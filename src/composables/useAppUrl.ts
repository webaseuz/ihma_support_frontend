import { ref } from "vue";

interface ITrustedHosts {
  host: string;
  sts_domain: string;
}
const trustedHosts: ITrustedHosts[] = [
  {
    host: "https://support.ihmatest.uz",
    sts_domain: "https://auth.ihmatest.uz"
  },
  {
    host: "https://support.ihma.uz",
    sts_domain: "https://auth.ihma.uz"
  },
  {
    host: "https://tsupport.ihmatest.uz",
    sts_domain: "https://tauth.ihmatest.uz"
  },
  {
    host: "https://tsupport.ihma.uz",
    sts_domain: "https://tauth.ihma.uz"
  }
];

export const useAppUrl = () => {
  const STS_DOMAIN = ref<string>("https://tauth.ihmatest.uz");
  const API_URL = ref<string>("https://tsupport.ihmatest.uz/api");
  const DOMAIN = ref<string>("https://tsupport.ihma.uz");

  // const STS_DOMAIN = ref<string>("https://auth.ihma.uz");
  // const API_URL = ref<string>("https://support.ihma.uz/api");
  // const DOMAIN = ref<string>("https://support.ihma.uz");

  trustedHosts.forEach((el) => {
    if (window.location.href.indexOf(el.host) > -1) {
      STS_DOMAIN.value = el.sts_domain;
      API_URL.value = `${el.host}/api`;
      DOMAIN.value = `${el.host}`;
    }
  });

  return {
    STS_DOMAIN,
    API_URL,
    DOMAIN
  };
};
