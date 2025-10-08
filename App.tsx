import "react-native-gesture-handler";
import "react-native-reanimated";

import React from "react";
import { enableScreens } from "react-native-screens";
import RootNavigator from "./navigation/RootNavigator";
import { LumiMoodProvider } from "./context/LumiMoodProvider";
import { ToastProvider } from "./context/ToastProvider";

enableScreens(true);

export default function App() {
  return (
    <ToastProvider>
      <LumiMoodProvider>
        <RootNavigator />
      </LumiMoodProvider>
    </ToastProvider>
  );
}
