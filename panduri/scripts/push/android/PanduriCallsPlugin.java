package com.yanx.panduri;

import android.content.Intent;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** The page's side of an Android call notification: Answer opens the app with the call; the page answers it.
    (VoIP tokens are an iPhone thing: register() only resolves here.) */
@CapacitorPlugin(name = "PanduriCalls")
public class PanduriCallsPlugin extends Plugin {
    private JSObject pending;

    @Override public void load() { take(getActivity().getIntent()); }

    @Override protected void handleOnNewIntent(Intent intent) { super.handleOnNewIntent(intent); take(intent); }

    private void take(Intent intent) {
        if (intent == null || intent.getStringExtra("call") == null || intent.getStringExtra("callAction") == null) return;
        String call = intent.getStringExtra("call"), action = intent.getStringExtra("callAction");
        intent.removeExtra("callAction");
        PanduriCalls.stop(getContext(), call);
        JSObject data = new JSObject();
        data.put("call", call);
        data.put("action", "show".equals(action) ? "show" : "answer");
        if (hasListeners("callAction")) notifyListeners("callAction", data, true); else pending = data;
    }

    @PluginMethod public void register(PluginCall call) { call.resolve(); }
    @PluginMethod public void pending(PluginCall call) { JSObject p = pending != null ? pending : new JSObject(); pending = null; call.resolve(p); }
    @PluginMethod public void end(PluginCall call) { PanduriCalls.stop(getContext(), call.getString("call")); call.resolve(); }
}
