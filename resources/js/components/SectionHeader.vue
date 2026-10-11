<script setup>
defineProps({
    eyebrow: {
        type: String,
        default: '',
    },
    title: {
        type: String,
        required: true,
    },
    level: {
        type: String,
        default: 'h2',
    },
    align: {
        type: String,
        default: 'center',
    },
    size: {
        type: String,
        default: 'md',
    },
    titleColor: {
        type: String,
        default: 'text-azul-700',
    },
    eyebrowColor: {
        type: String,
        default: 'text-plata-600',
    },
})
</script>

<template>
    <header
        class="flex flex-col items-center"
        :class="{
            'text-center': align === 'center',
            'text-left': align === 'left',
            'items-center': align === 'center',
            'items-start': align === 'left',
        }"
    >
        <slot name="eyebrow">
            <span
                v-if="eyebrow"
                class="text-xs font-medium tracking-wide md:text-sm"
                :class="eyebrowColor"
            >
                {{ eyebrow }}
            </span>
        </slot>
        <component
            :is="level"
            class="pt-4 pb-8 font-medium"
            :class="[
                titleColor,
                {
                    'text-2xl md:text-8xl md:pb-12': size === 'xl',
                    'text-2xl md:text-6xl': size === 'lg',
                    'text-3xl md:text-5xl': size === 'md',
                    'text-2xl md:text-4xl': size === 'sm',
                },
            ]"
        >
            <slot>{{ title }}</slot>
        </component>
    </header>
</template>
