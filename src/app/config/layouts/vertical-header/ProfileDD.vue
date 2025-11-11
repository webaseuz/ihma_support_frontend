<script setup lang="ts">
import { DoorExitIcon } from "vue-tabler-icons";
import AuthService from "@/services/auth.service";
import { useAuth } from "../../store/auth";
const authStore = useAuth();

function Logout() {
  let auth = new AuthService();
  auth.logout().then(() => {
    localStorage.clear();
    authStore.LogOut();
  });
}
</script>

<template>
  <v-menu :close-on-content-click="false">
    <template v-slot:activator="{ props }">
      <v-row class="align-center">
        <v-col>
          <v-btn
            class="custom-hover-primary"
            variant="text"
            v-bind="props"
            icon
          >
            <v-avatar size="35">
              <img src="@/assets/images/profile.jpg" width="35" alt="Julia" />
            </v-avatar>

            <v-tooltip activator="parent" location="top">
              {{ $t("changeProfile") }}
            </v-tooltip>
          </v-btn>
        </v-col>
      </v-row>
    </template>
    <v-sheet rounded="md" width="450" elevation="11" style="margin-top: 10px">
      <div class="px-8 pt-6" v-if="authStore.user_info">
        <h6 class="text-h5 font-weight-medium">{{ $t("title") }}</h6>
        <div class="d-flex align-center my-4">
          <div class="ml-3">
            <h6 class="text-h6 mb-n1">
              {{ authStore.user_info?.fullName }}
            </h6>
            <h6
              class="text-subtitle-1 mt-2 text-grey200 font-weight-regular textSecondary"
            >
              <span class="text-grey200"> {{ $t("organization") }} </span>:
              {{ authStore.user_info.currentOrganizationName }}
            </h6>
            <div class="d-flex flex-column" v-if="authStore.user_info.region">
              <h6 class="text-subtitle-1 font-weight-regular textSecondary">
                <span class="text-grey200"> {{ $t("region") }} </span>:
                {{ authStore.user_info.region.regionName || "-" }}
              </h6>
              <h6 class="text-subtitle-1 font-weight-regular textSecondary">
                <span class="text-grey200"> {{ $t("district") }} </span>:
                {{ authStore.user_info.region.districtName || "-" }}
              </h6>
            </div>
          </div>
        </div>
        <v-divider></v-divider>
      </div>
      <div class="pt-4 pb-3 px-4 text-center">
        <v-row>
          <v-col>
            <v-btn color="primary" variant="flat" block @click="Logout">
              <DoorExitIcon size="20" style="margin-right: 20px" />
              {{ $t("Logout") }}
            </v-btn>
          </v-col>
        </v-row>
      </div>
    </v-sheet>
  </v-menu>
</template>
