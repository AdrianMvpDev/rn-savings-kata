package com.adrianmvpdev.reactnativesavings

import android.app.AlertDialog
import android.util.Log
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
    val activity = reactApplicationContext.currentActivity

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

  override fun notifyGoalCompleted(
    goalName: String?,
    promise: Promise,
  ) {
    Log.d(
      NAME,
      "notifyGoalCompleted RECEIVED: $goalName",
    )

    val activity = reactApplicationContext.currentActivity

    if (activity == null) {
      Log.d(
        NAME,
        "NO CURRENT ACTIVITY",
      )

      promise.resolve(null)
      return
    }

    activity.runOnUiThread {
      AlertDialog.Builder(activity)
        .setTitle("Goal completed 🎉")
        .setMessage(
          "Congratulations! You completed your goal: $goalName",
        )
        .setPositiveButton("OK") { _, _ ->
          promise.resolve(null)
        }
        .show()
    }
  }

  companion object {
    const val NAME = NativeReactNativeSavingsSpec.NAME
  }
}