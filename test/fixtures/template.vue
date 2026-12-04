<template>
    <div id="a" id="b">
        <textarea>{{ text }}</textarea>
        <span v-for="item in list" v-if="item" :key="item">{{ item }}</span>
        <component></component>
    </div>
</template>

<script>
export default {
    props: ['list', '$bad'],
    data() {
        return {text: ''};
    },
    watch: {
        text: () => {},
    },
    methods: {
        change() {
            this.list = [];
        },
    },
    beforeDestroy() {},
};
</script>
