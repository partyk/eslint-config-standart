<template>
  <div>
      <span v-for="item in items">{{ item }}</span>
  </div>
</template>

<script>
export default {
    name: 'Component',
    components: {Unused: {}},
    props: {
        list: {type: Array, default: []},
    },
    data: {
        items: [],
    },
    computed: {
        total() {
          this.count = 1;
        },
    },
    methods: {
        run() {
            const value = "double"
            switch (value) {
            case 1:
                break;
            }
        },
    }
}
</script>
