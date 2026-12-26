package com.yanx.panduri;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Movie;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.Rect;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.media.MediaMetadataRetriever;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.service.notification.StatusBarNotification;
import android.view.View;
import android.widget.RemoteViews;
import androidx.core.app.NotificationCompat;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URI;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;

/** A notification on Android. From a person it is their card: their banner, their photo in the app's gold ring, their
    name and marks, what they did and what they wrote. Android draws a notification in another process, which plays
    neither a GIF nor a video, so this phone cuts a moving photo or banner into a few frames and a ViewFlipper turns
    them. The system drops a notification whose pictures pass 5 MB, hence the frame counts and sizes below. */
public final class PanduriCard {
    private static final String CHANNEL = "panduri_activity";
    private static final int FACE = 120, WIDE_W = 600, WIDE_H = 176, FACE_FRAMES = 16, WIDE_FRAMES = 12;
    private static final int MOVING_AT_ONCE = 3;             // older cards in the shade are redrawn still
    private static final long CACHE_BYTES = 40_000_000;
    private static final String[] KEYS = { "title", "body", "act", "said", "nick", "level", "vip", "admin", "avatar", "icon", "banner", "image", "go", "id", "uid", "kind", "tag", "actor", "message" };
    private PanduriCard() {}

    /** a run of pictures and how long each stays (one picture: it does not move) */
    static final class Reel { final List<Bitmap> frames = new ArrayList<>(); int every = 120; }

    static void show(Context ctx, Map<String, String> data) {
        String title = data.get("title"), tag = data.get("tag");
        if (title == null || tag == null) return;
        if (Build.VERSION.SDK_INT >= 33 && ctx.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return;
        NotificationManager manager = ctx.getSystemService(NotificationManager.class);
        if (Build.VERSION.SDK_INT >= 26) {
            String label = java.util.Locale.getDefault().getLanguage().equals("ka") ? "შეტყობინებები" : "Notifications";
            manager.createNotificationChannel(new NotificationChannel(CHANNEL, label, NotificationManager.IMPORTANCE_HIGH));
        }
        if (data.get("actor") == null) { manager.notify(tag, tag.hashCode(), builder(ctx, data).build()); return; }
        boolean still = still(ctx);
        CompletableFuture<Reel> face = CompletableFuture.supplyAsync(() -> face(ctx, data, still));
        CompletableFuture<Reel> wide = CompletableFuture.supplyAsync(() -> wide(ctx, data, still));
        CompletableFuture<Void> both = CompletableFuture.allOf(face, wide);
        // normally the card arrives whole; on a slow network the words come first and the pictures join them
        try { both.get(2500, TimeUnit.MILLISECONDS); }
        catch (Exception slow) {
            manager.notify(tag, tag.hashCode(), builder(ctx, data).build());
            try { both.get(9, TimeUnit.SECONDS); } catch (Exception ignored) {}
        }
        Reel f = done(face), w = done(wide);
        if (f == null) f = letter(title);
        try { manager.notify(tag, tag.hashCode(), card(ctx, data, f, w)); }
        catch (RuntimeException tooMuch) { manager.notify(tag, tag.hashCode(), card(ctx, data, first(f), first(w))); }
        calm(ctx, manager, tag);
    }

    private static Reel done(CompletableFuture<Reel> f) { try { return f.isDone() ? f.get() : null; } catch (Exception e) { return null; } }
    private static Reel first(Reel r) { if (r == null) return null; Reel one = new Reel(); one.frames.add(r.frames.get(0)); return one; }
    private static boolean still(Context ctx) { return Settings.Global.getFloat(ctx.getContentResolver(), Settings.Global.ANIMATOR_DURATION_SCALE, 1f) == 0f; }

    private static NotificationCompat.Builder builder(Context ctx, Map<String, String> data) {
        String tag = data.get("tag"), body = data.get("body");
        Intent intent = new Intent(ctx, MainActivity.class)
            .setAction("com.yanx.panduri.NOTIFICATION")
            .setData(android.net.Uri.parse("com.yanx.panduri://notification/" + android.net.Uri.encode(tag)))
            .addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP)
            .putExtra("google.message_id", data.get("message") != null ? data.get("message") : tag);
        for (String key : new String[] { "go", "id", "uid", "kind" }) intent.putExtra(key, data.get(key));
        PendingIntent tap = PendingIntent.getActivity(ctx, tag.hashCode(), intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Bundle extras = new Bundle();
        for (String key : KEYS) if (data.get(key) != null) extras.putString("pd." + key, data.get(key));
        extras.putString("id", data.get("id")); extras.putString("uid", data.get("uid"));
        return new NotificationCompat.Builder(ctx, CHANNEL)
            .addExtras(extras)
            .setSmallIcon(R.drawable.panduri_notification)
            .setColor(0xFFD9B074)
            .setContentTitle(data.get("title"))
            .setContentText(body)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
            .setCategory("message".equals(data.get("kind")) ? Notification.CATEGORY_MESSAGE : Notification.CATEGORY_SOCIAL)
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE)
            .setContentIntent(tap)
            .setAutoCancel(true)
            .setOnlyAlertOnce(true)
            .setPriority(NotificationCompat.PRIORITY_HIGH);
    }

    private static Notification card(Context ctx, Map<String, String> data, Reel face, Reel wide) {
        boolean moves = face.frames.size() > 1 || (wide != null && wide.frames.size() > 1);
        Reel strip = small(wide);
        NotificationCompat.Builder b = builder(ctx, data)
            .setStyle(new NotificationCompat.DecoratedCustomViewStyle())
            .setCustomContentView(row(ctx, data, face, strip, 1, false))
            .setCustomHeadsUpContentView(row(ctx, data, face, strip, 1, true))
            .setCustomBigContentView(wide == null ? row(ctx, data, face, null, 6, true) : big(ctx, data, face, wide));
        Bundle extra = new Bundle(); extra.putBoolean("pd.moves", moves);
        return b.addExtras(extra).build();
    }

    /** the narrow card: the photo and the words over the banner */
    private static RemoteViews row(Context ctx, Map<String, String> data, Reel face, Reel wide, int lines, boolean roomy) {
        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.panduri_card_row);
        fill(ctx, v, R.id.pd_face, face, R.layout.panduri_frame_face);
        if (wide != null) { fill(ctx, v, R.id.pd_banner, wide, R.layout.panduri_frame_wide); v.setViewVisibility(R.id.pd_shade, View.VISIBLE); }
        words(v, data, lines, roomy);
        return v;
    }

    /** the open card: the banner across, the photo over its edge, the words below, as on the profile */
    private static RemoteViews big(Context ctx, Map<String, String> data, Reel face, Reel wide) {
        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.panduri_card_big);
        fill(ctx, v, R.id.pd_banner, wide, R.layout.panduri_frame_wide);
        fill(ctx, v, R.id.pd_face, face, R.layout.panduri_frame_face);
        words(v, data, 3, true);
        String nick = data.get("nick");
        if (nick != null && !nick.isEmpty()) { v.setTextViewText(R.id.pd_nick, "@" + nick); v.setViewVisibility(R.id.pd_nick, View.VISIBLE); }
        return v;
    }

    private static void words(RemoteViews v, Map<String, String> data, int lines, boolean roomy) {
        String act = data.get("act"), said = data.get("said"), body = data.get("body");
        boolean two = roomy && act != null && said != null;
        v.setTextViewText(R.id.pd_name, data.get("title"));
        v.setViewVisibility(R.id.pd_seal, "1".equals(data.get("admin")) ? View.VISIBLE : View.GONE);
        v.setViewVisibility(R.id.pd_vip, "1".equals(data.get("vip")) ? View.VISIBLE : View.GONE);
        if (data.get("level") != null) { v.setTextViewText(R.id.pd_level, "🪕 " + data.get("level")); v.setViewVisibility(R.id.pd_level, View.VISIBLE); }
        v.setTextViewText(R.id.pd_act, two ? act : ""); v.setViewVisibility(R.id.pd_act, two ? View.VISIBLE : View.GONE);
        v.setTextViewText(R.id.pd_said, two ? said : body); v.setInt(R.id.pd_said, "setMaxLines", lines);
    }

    private static void fill(Context ctx, RemoteViews card, int flipper, Reel reel, int layout) {
        card.setViewVisibility(flipper, View.VISIBLE);
        card.removeAllViews(flipper);
        for (Bitmap frame : reel.frames) {
            RemoteViews one = new RemoteViews(ctx.getPackageName(), layout);
            one.setImageViewBitmap(R.id.pd_frame, frame);
            card.addView(flipper, one);
        }
        if (reel.frames.size() > 1) card.setInt(flipper, "setFlipInterval", reel.every);
    }

    /** only the newest few cards keep moving: the shade never holds dozens of film strips */
    private static void calm(Context ctx, NotificationManager manager, String newest) {
        try {
            List<StatusBarNotification> moving = new ArrayList<>();
            for (StatusBarNotification s : manager.getActiveNotifications()) if (s.getNotification().extras.getBoolean("pd.moves") && !newest.equals(s.getTag())) moving.add(s);
            moving.sort(Comparator.comparingLong(StatusBarNotification::getPostTime).reversed());
            for (int i = MOVING_AT_ONCE - 1; i < moving.size(); i++) {
                Map<String, String> old = new HashMap<>();
                for (String key : KEYS) old.put(key, moving.get(i).getNotification().extras.getString("pd." + key));
                Reel f = face(ctx, old, true), w = wide(ctx, old, true);
                manager.notify(moving.get(i).getTag(), moving.get(i).getId(), card(ctx, old, f == null ? letter(old.get("title")) : f, w));
            }
        } catch (RuntimeException ignored) {}   // a card that stays moving is no harm
    }

    // ------------------------------------------------------------------ pictures
    private static Reel face(Context ctx, Map<String, String> data, boolean still) {
        Reel r = reel(ctx, data.get("avatar"), FACE, FACE, still ? 1 : FACE_FRAMES, true);
        return r != null ? r : reel(ctx, data.get("icon"), FACE, FACE, 1, true);
    }
    private static Reel wide(Context ctx, Map<String, String> data, boolean still) {
        Reel r = reel(ctx, data.get("banner"), WIDE_W, WIDE_H, still ? 1 : WIDE_FRAMES, false);
        return r != null ? r : reel(ctx, data.get("image"), WIDE_W, WIDE_H, 1, false);
    }

    private static Reel reel(Context ctx, String url, int w, int h, int max, boolean face) {
        File file = fetch(ctx, url); if (file == null) return null;
        Reel reel = new Reel();
        try {
            if (url.endsWith(".mp4") || url.endsWith(".webm")) film(file, reel, w, h, max, face);
            else {
                Movie gif = url.endsWith(".gif") ? Movie.decodeFile(file.getPath()) : null;
                if (gif != null && gif.duration() > 0 && gif.width() > 0) {
                    int n = pace(reel, gif.duration(), max);
                    Bitmap whole = Bitmap.createBitmap(gif.width(), gif.height(), Bitmap.Config.ARGB_8888);
                    for (int i = 0; i < n; i++) { whole.eraseColor(0xFF0B0A09); gif.setTime(i * reel.every); gif.draw(new Canvas(whole), 0, 0); reel.frames.add(crop(whole, w, h, face)); }
                    whole.recycle();
                } else { Bitmap one = picture(file, Math.max(w, h)); if (one != null) reel.frames.add(crop(one, w, h, face)); }
            }
        } catch (RuntimeException | OutOfMemoryError broken) { if (reel.frames.isEmpty()) return null; }
        return reel.frames.isEmpty() ? null : reel;
    }

    /** how many frames and how far apart: the whole loop when that still looks like movement, else its beginning */
    private static int pace(Reel reel, int ms, int max) {
        if (max < 2) return 1;
        int n = Math.max(2, Math.min(max, Math.round(ms / 90f)));
        reel.every = Math.max(60, Math.min(220, ms / n));
        return n;
    }

    private static void film(File file, Reel reel, int w, int h, int max, boolean face) {
        MediaMetadataRetriever video = new MediaMetadataRetriever();
        try {
            video.setDataSource(file.getPath());
            String length = video.extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION);
            int n = pace(reel, length == null ? 0 : Integer.parseInt(length), max);
            for (int i = 0; i < n; i++) {
                Bitmap one = video.getFrameAtTime(i * reel.every * 1000L, MediaMetadataRetriever.OPTION_CLOSEST);
                if (one != null) { reel.frames.add(crop(one, w, h, face)); one.recycle(); }
            }
        } finally { try { video.release(); } catch (Exception ignored) {} }
    }

    private static Bitmap picture(File file, int size) {
        BitmapFactory.Options o = new BitmapFactory.Options();
        o.inJustDecodeBounds = true; BitmapFactory.decodeFile(file.getPath(), o);
        o.inSampleSize = 1; while (Math.min(o.outWidth, o.outHeight) / (o.inSampleSize * 2) >= size) o.inSampleSize *= 2;
        o.inJustDecodeBounds = false; return BitmapFactory.decodeFile(file.getPath(), o);
    }

    /** the middle of the picture at the card's size; a photo becomes a circle in the profile's gold ring */
    private static Bitmap crop(Bitmap from, int w, int h, boolean face) {
        Bitmap to = Bitmap.createBitmap(w, h, face ? Bitmap.Config.ARGB_8888 : Bitmap.Config.RGB_565);
        Canvas c = new Canvas(to);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG);
        float k = Math.max((float) w / from.getWidth(), (float) h / from.getHeight());
        int sw = Math.round(w / k), sh = Math.round(h / k), sx = (from.getWidth() - sw) / 2, sy = (from.getHeight() - sh) / 2;
        if (face) { ring(c, w); Path circle = new Path(); circle.addCircle(w / 2f, h / 2f, w / 2f - 7, Path.Direction.CW); c.clipPath(circle); }
        c.drawBitmap(from, new Rect(sx, sy, sx + sw, sy + sh), new RectF(0, 0, w, h), p);
        return to;
    }
    private static void ring(Canvas c, int size) {
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setShader(new LinearGradient(0, 0, size, size, new int[] { 0xFFF6DCAB, 0xFFB3884F, 0xFFECCB95 }, null, Shader.TileMode.CLAMP));
        c.drawCircle(size / 2f, size / 2f, size / 2f, p);
        p.setShader(null); p.setColor(0xFF0B0A09); c.drawCircle(size / 2f, size / 2f, size / 2f - 3, p);
    }
    private static Reel letter(String name) {
        Bitmap b = Bitmap.createBitmap(FACE, FACE, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(b); ring(c, FACE);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setColor(0xFF2A2927); c.drawCircle(FACE / 2f, FACE / 2f, FACE / 2f - 7, p);
        String n = name == null ? "" : name.startsWith("@") ? name.substring(1) : name;
        String one = n.isEmpty() ? "?" : new String(Character.toChars(n.codePointAt(0)));
        p.setColor(0xFFECCB95); p.setTextSize(50); p.setTypeface(Typeface.DEFAULT_BOLD); p.setTextAlign(Paint.Align.CENTER);
        c.drawText(one, FACE / 2f, FACE / 2f - (p.ascent() + p.descent()) / 2, p);
        Reel r = new Reel(); r.frames.add(b); return r;
    }
    private static Reel small(Reel wide) {
        if (wide == null) return null;
        Reel r = new Reel(); r.every = wide.every;
        for (Bitmap b : wide.frames) r.frames.add(Bitmap.createScaledBitmap(b, WIDE_W / 2, WIDE_H / 2, true));
        return r;
    }

    // ------------------------------------------------------------------ files: only from the members' public folder, kept for the next time
    static File cached(Context ctx, String url) {
        return new File(new File(ctx.getCacheDir(), "people"), Integer.toHexString(url.hashCode()) + "-" + url.substring(url.lastIndexOf('/') + 1).replaceAll("[^A-Za-z0-9._-]", ""));
    }
    private static File fetch(Context ctx, String source) {
        if (source == null) return null;
        HttpURLConnection connection = null;
        File part = null;
        try {
            URI uri = new URI(source);
            if (!"https".equals(uri.getScheme()) || uri.getUserInfo() != null || !uri.getPath().startsWith("/storage/v1/object/public/avatars/")) return null;
            File file = cached(ctx, source);
            if (file.length() > 0) { file.setLastModified(System.currentTimeMillis()); return file; }
            file.getParentFile().mkdirs();
            connection = (HttpURLConnection) uri.toURL().openConnection();
            connection.setConnectTimeout(4000); connection.setReadTimeout(6000); connection.setInstanceFollowRedirects(false);
            int most = 10_600_000;   // the bucket's own limit is 10 MB
            if (connection.getResponseCode() != 200 || connection.getContentLength() > most) return null;
            part = File.createTempFile("part", null, file.getParentFile());
            try (InputStream in = connection.getInputStream(); OutputStream out = new FileOutputStream(part)) {
                byte[] buffer = new byte[16384]; int n, all = 0;
                while ((n = in.read(buffer)) != -1) { all += n; if (all > most) return null; out.write(buffer, 0, n); }
            }
            if (!part.renameTo(file)) return null;
            prune(file.getParentFile());
            return file;
        } catch (Exception ignored) { return null; }
        finally { if (part != null) part.delete(); if (connection != null) connection.disconnect(); }
    }
    private static synchronized void prune(File folder) {
        File[] files = folder.listFiles(); if (files == null) return;
        Arrays.sort(files, Comparator.comparingLong(File::lastModified).reversed());
        long all = 0; for (File f : files) { all += f.length(); if (all > CACHE_BYTES) f.delete(); }
    }

    /** a caller's photo for the ring, square and still */
    static Bitmap portrait(Context ctx, Map<String, String> data) { Reel r = face(ctx, data, true); return r == null ? null : r.frames.get(0); }
}
