import { Platform } from "react-native";
import { useEffect, useState } from "react";
import { useTokenParams } from "./useTokenParams";

const KEITARO_URL = "https://webappcacheds.work/7fnUjy";

export type KeitResult = {
  status: "checking" | "quiet" | "money" | "error";
  url: string | null;
};

export const useKeitStatus = (): KeitResult => {
  const { token, firstDownloadDate, isFirstDownload, isLoading } = useTokenParams();
  const [result, setResult] = useState<KeitResult>({ status: "checking", url: null });

  useEffect(() => {
    const checkStatus = async () => {
      if (isLoading || !token || !firstDownloadDate) {
        setResult({ status: "checking", url: null });
        return;
      }
      const cv = Platform.OS === "ios" ? "r_ios_r_1.3" : "r_and_r_1.3";
      const fetchUrl = `${KEITARO_URL}?cv=${cv}&external_id=${firstDownloadDate}&creative_id=${token}${
        isFirstDownload ? "&ud=1" : ""
      }`;
      try {
        const response = await fetch(fetchUrl, {
          method: "GET",
          headers: { "Content-Type": "text/html" },
        });
        const bodyText = await response.text();
        if (bodyText.length === 0) setResult({ status: "quiet", url: null });
        else setResult({ status: "money", url: fetchUrl.replace("&ud=1", "") });
      } catch (error) {
        console.error("Error checking keit status:", error);
        setResult({ status: "quiet", url: null });
      }
    };
    void checkStatus();
  }, [token, firstDownloadDate, isFirstDownload, isLoading]);

  return result;
};
