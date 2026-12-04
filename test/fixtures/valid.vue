<template>
    <div
            class="box"
            :title="title">
        <span v-for="item in items" :key="item">{{ item }}</span>
    </div>
</template>

<script>
export default {
    name: 'Valid',
    props: {
        title: {type: String, default: ''},
    },
    data() {
        return {
            items: [],
        };
    },
    methods: {
        pick(value) {
            switch (value) {
                case 1:
                    return this.items;
                default:
                    return null;
            }
        },
    },
};
</script>
