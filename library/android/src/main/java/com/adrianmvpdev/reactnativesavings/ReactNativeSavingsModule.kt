package com.adrianmvpdev.reactnativesavings

import com.facebook.react.bridge.ReactApplicationContext

class ReactNativeSavingsModule(reactContext: ReactApplicationContext) :
  NativeReactNativeSavingsSpec(reactContext) {

  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }

  companion object {
    const val NAME = NativeReactNativeSavingsSpec.NAME
  }
}
