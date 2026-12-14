package com.yanx.panduri;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import androidx.core.app.Person;
import androidx.core.graphics.drawable.IconCompat;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import org.json.JSONObject;

/** An incoming call on Android: a CallStyle notification with Answer and Decline that rings like a phone call and,
    on a locked phone, opens full screen (USE_FULL_SCREEN_INTENT). The push function sends it as an FCM data message
    (type "call") only while the call still rings; "call_end" takes it away (answered elsewhere, cancelled, missed). */
public final class PanduriCalls {
    static final String CHANNEL = "panduri_calls";
    static final String ACTION_DECLINE = "com.yanx.panduri.CALL_DECLINE";
    private PanduriCalls() {}

    static int id(String call) { return ("call:" + call).hashCode(); }

    static void ring(Context ctx, Map<String, String> data, Bitmap face) {
        String call = data.get("call");
        if (call == null || !call.matches("[A-Za-z0-9-]{8,64}")) return;
        try { long at = Long.parseLong(data.get("at")); if (System.currentTimeMillis() / 1000 - at > 45) return; } catch (Exception ignored) {}   // late: not a ring any more
        if (Build.VERSION.SDK_INT >= 33 && ctx.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return;
        NotificationManager nm = ctx.getSystemService(NotificationManager.class);
        boolean ka = java.util.Locale.getDefault().getLanguage().equals("ka");
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel(CHANNEL, ka ? "ზარები" : "Calls", NotificationManager.IMPORTANCE_HIGH);
            ch.setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE), new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build());
            ch.enableVibration(true);
            ch.setVibrationPattern(new long[] {0, 800, 600, 800, 600, 800});
            ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(ch);
        }
        String name = data.get("title") != null ? data.get("title") : "PANDURI";
        boolean video = "1".equals(data.get("video"));
        int nid = id(call);
        Intent open = new Intent(ctx, MainActivity.class).setAction("com.yanx.panduri.CALL")
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP)
            .putExtra("callAction", "answer").putExtra("call", call).putExtra("go", data.get("go"));
        PendingIntent answer = PendingIntent.getActivity(ctx, nid, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Intent show = new Intent(open).putExtra("callAction", "show");
        PendingIntent full = PendingIntent.getActivity(ctx, nid + 1, show, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Intent no = new Intent(ctx, Receiver.class).setAction(ACTION_DECLINE).putExtra("call", call)
            .putExtra("api", data.get("api")).putExtra("key", data.get("key")).putExtra("tk", data.get("tk"));
        PendingIntent decline = PendingIntent.getBroadcast(ctx, nid + 2, no, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Person.Builder who = new Person.Builder().setName(name).setImportant(true);
        if (face != null) who.setIcon(IconCompat.createWithBitmap(face));
        NotificationCompat.Builder b = new NotificationCompat.Builder(ctx, CHANNEL)
            .setSmallIcon(R.drawable.panduri_notification)
            .setContentTitle(name)
            .setContentText(data.get("body"))
            .setCategory(Notification.CATEGORY_CALL)
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setOngoing(true)
            .setAutoCancel(true)
            .setTimeoutAfter(45000)
            .setContentIntent(full)
            .setFullScreenIntent(full, true)
            .setStyle(NotificationCompat.CallStyle.forIncomingCall(who.build(), decline, answer).setIsVideo(video));
        if (face != null) b.setLargeIcon(face);
        Notification n = b.build();
        n.flags |= Notification.FLAG_INSISTENT;   // rings until answered, declined or taken away
        nm.notify("call:" + call, nid, n);
    }

    static void stop(Context ctx, String call) {
        if (call == null) return;
        ctx.getSystemService(NotificationManager.class).cancel("call:" + call, id(call));
    }

    /** Decline from the notification: the server ends the ring with this call's own token (no session needed) */
    public static final class Receiver extends BroadcastReceiver {
        @Override public void onReceive(Context ctx, Intent intent) {
            if (!ACTION_DECLINE.equals(intent.getAction())) return;
            String call = intent.getStringExtra("call"), api = intent.getStringExtra("api"), key = intent.getStringExtra("key"), tk = intent.getStringExtra("tk");
            stop(ctx, call);
            if (call == null || api == null || key == null || tk == null || !api.startsWith("https://")) return;
            PendingResult done = goAsync();
            new Thread(() -> {
                HttpURLConnection c = null;
                try {
                    c = (HttpURLConnection) new URL(api + "/rest/v1/rpc/call_decline").openConnection();
                    c.setRequestMethod("POST"); c.setConnectTimeout(8000); c.setReadTimeout(8000); c.setDoOutput(true);
                    c.setRequestProperty("Content-Type", "application/json"); c.setRequestProperty("apikey", key); c.setRequestProperty("Authorization", "Bearer " + key);
                    JSONObject body = new JSONObject().put("call_ref", call).put("secret", tk);
                    try (OutputStream o = c.getOutputStream()) { o.write(body.toString().getBytes(StandardCharsets.UTF_8)); }
                    c.getResponseCode();
                } catch (Exception ignored) {
                } finally { if (c != null) c.disconnect(); done.finish(); }
            }).start();
        }
    }
}
