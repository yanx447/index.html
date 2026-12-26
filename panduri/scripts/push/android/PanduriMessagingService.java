package com.yanx.panduri;

import android.app.ActivityManager;
import android.graphics.Bitmap;
import com.capacitorjs.plugins.pushnotifications.MessagingService;
import com.google.firebase.messaging.RemoteMessage;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;

public class PanduriMessagingService extends MessagingService {
    @Override
    public void onMessageReceived(RemoteMessage message) {
        super.onMessageReceived(message);   // tells an open page, which reads its inbox at once
        Map<String, String> data = new HashMap<>(message.getData());
        // calls: a ring rings like a phone call (PanduriCalls); its end takes the ring away on this phone too
        if ("call_end".equals(data.get("type"))) { PanduriCalls.stop(this, data.get("call")); return; }
        if ("call".equals(data.get("kind"))) {
            CompletableFuture<Bitmap> face = CompletableFuture.supplyAsync(() -> PanduriCard.portrait(this, data));
            Bitmap got = null;
            try { got = face.get(1500, TimeUnit.MILLISECONDS); } catch (Exception ignored) {}
            PanduriCalls.ring(this, data, got);
            return;
        }
        if (looking()) return;   // the open app shows the card itself: not twice
        data.put("message", message.getMessageId());
        PanduriCard.show(this, data);
    }

    /** the app is on the screen, unlocked */
    private static boolean looking() {
        ActivityManager.RunningAppProcessInfo me = new ActivityManager.RunningAppProcessInfo();
        ActivityManager.getMyMemoryState(me);
        return me.importance == ActivityManager.RunningAppProcessInfo.IMPORTANCE_FOREGROUND;
    }
}
