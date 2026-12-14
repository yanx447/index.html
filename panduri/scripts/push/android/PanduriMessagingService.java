package com.yanx.panduri;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.Build;
import android.os.Bundle;
import androidx.core.app.NotificationCompat;
import com.capacitorjs.plugins.pushnotifications.MessagingService;
import com.google.firebase.messaging.RemoteMessage;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.URI;
import java.net.HttpURLConnection;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;

public class PanduriMessagingService extends MessagingService {
    private static final String CHANNEL = "panduri_activity";
    private static final int MAX_IMAGE_BYTES = 1_500_000;

    @Override
    public void onMessageReceived(RemoteMessage message) {
        super.onMessageReceived(message);
        Map<String, String> data = message.getData();
        // calls: a ring rings like a phone call (PanduriCalls); its end takes the ring away on this phone too
        if ("call_end".equals(data.get("type"))) { PanduriCalls.stop(this, data.get("call")); return; }
        if ("call".equals(data.get("kind"))) {
            CompletableFuture<Bitmap> face = CompletableFuture.supplyAsync(() -> image(data.get("icon"), 160));
            Bitmap got = null;
            try { got = face.get(1500, TimeUnit.MILLISECONDS); } catch (Exception ignored) {}
            PanduriCalls.ring(this, data, got);
            return;
        }
        String title = data.get("title");
        String tag = data.get("tag");
        if (title == null || tag == null) return;
        if (Build.VERSION.SDK_INT >= 33 &&
            checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return;

        NotificationManager manager = getSystemService(NotificationManager.class);
        if (Build.VERSION.SDK_INT >= 26) {
            String label = java.util.Locale.getDefault().getLanguage().equals("ka") ? "შეტყობინებები" : "Notifications";
            manager.createNotificationChannel(new NotificationChannel(CHANNEL, label, NotificationManager.IMPORTANCE_HIGH));
        }

        int notificationId = tag.hashCode();
        Intent intent = new Intent(this, MainActivity.class)
            .setAction("com.yanx.panduri.NOTIFICATION")
            .setData(android.net.Uri.parse("com.yanx.panduri://notification/" + android.net.Uri.encode(tag)))
            .addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP)
            .putExtra("google.message_id", message.getMessageId() != null ? message.getMessageId() : tag);
        for (String key : new String[] {"go", "id", "uid", "kind"}) intent.putExtra(key, data.get(key));
        PendingIntent tap = PendingIntent.getActivity(this, notificationId, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        String body = data.get("body");
        Bundle extras = new Bundle();
        extras.putString("id", data.get("id"));
        extras.putString("uid", data.get("uid"));
        NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL)
            .addExtras(extras)
            .setSmallIcon(R.drawable.panduri_notification)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
            .setCategory("message".equals(data.get("kind")) ? Notification.CATEGORY_MESSAGE : Notification.CATEGORY_SOCIAL)
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE)
            .setContentIntent(tap)
            .setAutoCancel(true)
            .setOnlyAlertOnce(true)
            .setPriority(NotificationCompat.PRIORITY_HIGH);
        manager.notify(tag, notificationId, builder.build());

        CompletableFuture<Bitmap> avatar = CompletableFuture.supplyAsync(() -> image(data.get("icon"), 160));
        CompletableFuture<Bitmap> banner = CompletableFuture.supplyAsync(() -> image(data.get("image"), 900));
        try { CompletableFuture.allOf(avatar, banner).get(5, TimeUnit.SECONDS); } catch (Exception ignored) {}
        Bitmap face = avatar.getNow(null), cover = banner.getNow(null);
        if (face != null || cover != null) {
            if (face != null) builder.setLargeIcon(face);
            if (cover != null) builder.setStyle(new NotificationCompat.BigPictureStyle().bigPicture(cover).setSummaryText(body));
            manager.notify(tag, notificationId, builder.build());
        }
    }

    private Bitmap image(String source, int maxSize) {
        if (source == null) return null;
        HttpURLConnection connection = null;
        try {
            URI uri = new URI(source);
            if (!"https".equals(uri.getScheme()) || uri.getUserInfo() != null ||
                !uri.getPath().startsWith("/storage/v1/object/public/avatars/")) return null;
            connection = (HttpURLConnection) uri.toURL().openConnection();
            connection.setConnectTimeout(2300);
            connection.setReadTimeout(2300);
            connection.setInstanceFollowRedirects(false);
            if (connection.getResponseCode() != 200 || connection.getContentLength() > MAX_IMAGE_BYTES) return null;
            try (InputStream input = connection.getInputStream(); ByteArrayOutputStream output = new ByteArrayOutputStream()) {
                byte[] buffer = new byte[8192];
                int count;
                while ((count = input.read(buffer)) != -1) {
                    if (output.size() + count > MAX_IMAGE_BYTES) return null;
                    output.write(buffer, 0, count);
                }
                byte[] bytes = output.toByteArray();
                BitmapFactory.Options options = new BitmapFactory.Options();
                options.inJustDecodeBounds = true;
                BitmapFactory.decodeByteArray(bytes, 0, bytes.length, options);
                options.inSampleSize = 1;
                while (Math.max(options.outWidth, options.outHeight) / options.inSampleSize > maxSize * 2) options.inSampleSize *= 2;
                options.inJustDecodeBounds = false;
                return BitmapFactory.decodeByteArray(bytes, 0, bytes.length, options);
            }
        } catch (Exception ignored) {
            return null;
        } finally {
            if (connection != null) connection.disconnect();
        }
    }
}
