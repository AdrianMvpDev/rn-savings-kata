package com.adrianmvpdev.reactnativesavings

import android.app.AlertDialog
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext

class ReactNativeSavingsModule(
  reactContext: ReactApplicationContext,
) : NativeReactNativeSavingsSpec(reactContext) {

  override fun showConfirmDialog(
    title: String?,
    message: String?,
    promise: Promise,
  ) {
    val activity = currentActivity

    if (activity == null) {
      promise.reject(
        "NO_ACTIVITY",
        "Unable to show confirmation dialog because there is no current activity.",
      )
      return
    }

    activity.runOnUiThread {
      AlertDialog.Builder(activity)
        .setTitle(title)
        .setMessage(message)
        .setPositiveButton("Confirm") { _, _ ->
          promise.resolve(true)
        }
        .setNegativeButton("Cancel") { _, _ ->
          promise.resolve(false)
        }
        .setOnCancelListener {
          promise.resolve(false)
        }
        .show()
    }
  }

  companion object {
    const val NAME = NativeReactNativeSavingsSpec.NAME
  }
}