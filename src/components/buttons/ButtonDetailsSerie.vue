<template>
    <template v-if="toDiscover">
        <v-list-item v-if="serie.addedAt && menuItem" :prepend-icon="INFO_ICON" title="Page des détails"
            @click="$router.push(`/discover/${serie.id}`)" />

        <v-tooltip v-else-if="serie.addedAt" text="Page des détails" :location="tooltipLocation">
            <template v-slot:activator="{ props }">
                <v-btn v-bind="props" :color="MAIN_COLOR" elevation="0" :icon="INFO_ICON" variant="text"
                    @click="$router.push(`/discover/${serie.id}`)" />
            </template>
        </v-tooltip>
    </template>
    <v-tooltip v-else-if="toSerie && exists" text="Ma série" :location="tooltipLocation">
        <template v-slot:activator="{ props }">
            <v-btn v-bind="props" elevation="0" :icon="USER_SHOW_ICON" variant="text"
                @click="$router.push(`/series/${serie.id}`)" />
        </template>
    </v-tooltip>
</template>

<script lang="ts" setup>
import { TOOLTIP_LOCATION, MAIN_COLOR } from '@/constants/style';
import { INFO_ICON, USER_SHOW_ICON } from '@/constants/icons';
import type { Serie } from '@/models/serie';
import { useSerie } from '@/composables/serie';
import { ref, onBeforeMount, type PropType } from 'vue';

const props = defineProps({
    menuItem: { type: Boolean, default: false },
    serie: { type: Object as PropType<Serie>, required: true },
    toDiscover: { type: Boolean, default: false },
    toSerie: { type: Boolean, default: false },
    tooltipLocation: { type: String as PropType<"left" | "bottom">, default: TOOLTIP_LOCATION },
});

const { getSerieFromCache } = useSerie();

const exists = ref(false);

onBeforeMount(async () => {
    if (props.toSerie) exists.value = !!await getSerieFromCache(props.serie.id);
});
</script>
