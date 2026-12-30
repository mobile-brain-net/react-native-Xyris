import { useEffect, useState } from "react";
import * as Updates from "expo-updates";

const UPDATE_TIMEOUT_MS = 10000;

export const useCheckUpdates = () => {
  const [isReady, setIsReady] = useState(__DEV__);

  useEffect(() => {
    if (__DEV__) {
      return;
    }

    let didTimeout = false;

    const timeout = setTimeout(() => {
      didTimeout = true;
      setIsReady(true);
    }, UPDATE_TIMEOUT_MS);

    const checkForUpdates = async () => {
      try {
        const update = await Updates.checkForUpdateAsync();
        if (update.isAvailable) {
          await Updates.fetchUpdateAsync();
          await Updates.reloadAsync();
        }
      } catch {
        // Update check failed — continue launching the app
      } finally {
        if (!didTimeout) {
          clearTimeout(timeout);
          setIsReady(true);
        }
      }
    };
    checkForUpdates();
  }, []);

  if (!isReady) {
    return true;
  }
  return null;
};
