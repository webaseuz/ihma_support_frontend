<script setup lang="ts">
defineProps<{
    title?: string;
    breadcrumbs?: unknown;
    icon?: string;
}>();
</script>

<template>
    <div class="mt-3">
        <div class="d-flex justify-space-between">
            <div class="d-flex py-0 align-center">
                <div>
                    <h3 class="text-h3 mb-2">{{ title }}</h3>
                    <v-breadcrumbs
                        v-if="Array.isArray(breadcrumbs)"
                        :items="breadcrumbs"
                    >
                        <template v-slot:divider v-if="breadcrumbs">
                            <v-icon>mdi-chevron-right</v-icon>
                        </template>

                        <template v-slot:title="{ item }">
                            <h6
                                v-if="item.title"
                                class="text-medium-emphasis text-subtitle-1"
                            >
                                {{ $t(item.title) }}
                            </h6>
                        </template>
                    </v-breadcrumbs>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss">
.page-breadcrumb {
    .v-toolbar {
        background: transparent;
    }
}
</style>
