import { ref } from "vue";

interface ITrustedHosts {
  host: string;
  sts_domain: string;
}
const trustedHosts: ITrustedHosts[] = [
  {
    host: "https://efond.ihmatest.uz",
    sts_domain: "https://auth.ihmatest.uz"
  },
  {
    host: "https://efond.ihma.uz",
    sts_domain: "https://auth.ihma.uz"
  },
  {
    host: "https://tefond.ihmatest.uz",
    sts_domain: "https://tauth.ihmatest.uz"
  },
  {
    host: "https://tefond.ihma.uz",
    sts_domain: "https://tauth.ihma.uz"
  }
];

export const useAppUrl = () => {
  const STS_DOMAIN = ref<string>("https://tauth.ihmatest.uz");
  const API_URL = ref<string>("https://tefond.ihmatest.uz/api");
  const DOMAIN = ref<string>("https://tefond.ihma.uz");

  // const STS_DOMAIN = ref<string>("https://auth.ihma.uz");
  // const API_URL = ref<string>("https://efond.ihma.uz/api");
  // const DOMAIN = ref<string>("https://efond.ihma.uz");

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
