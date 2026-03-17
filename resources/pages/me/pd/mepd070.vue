<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
      <v-col md="12">
        <BaseTabs>
          <BaseTab :name="$t('buyer_box')" eager>
            <mepd070TAB1/>
          </BaseTab>
          <BaseTab :name="$t('buyer_box_1')" eager>
            <mepd070TAB2/>
          </BaseTab>
          <BaseTab :name="$t('process_box')" eager>
            <mepd070TAB3/>
          </BaseTab>
        </BaseTabs>
      </v-col>
    </v-row>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    mepd070TAB1: () => import("@/pages/me/pd/mepd070TAB1"),
    mepd070TAB2: () => import("@/pages/me/pd/mepd070TAB2"),
    mepd070TAB3: () => import("@/pages/me/pd/mepd070TAB3"),
  },
  data: () => ({
  }),
  async created() {
  },
  mounted() {
  },
  watch: {
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
  },
};
</script>
