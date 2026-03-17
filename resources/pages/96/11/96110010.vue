<template>
  <v-row>
    <v-col md="4" :column="$vuetify.breakpoint.mdAndDown">
      <F961100200
        ref="listEntry"
        :__main__="false"
        :display_sample="true"
        @selectpk="MasterSelectPk"
      />
    </v-col>
    <v-col md="8"> <F961100201 ref="entry" v-model="selectpk" /> </v-col>
  </v-row>
</template>

<script>
import DefaultLayout from "@/components/control/DefaultLayout";

import F961100201 from "@/pages/96/11/961100201";
import F961100200 from "@/pages/96/11/96110020";

export default {
  layout: "default",
  middleware: "user",
  components: {
    DefaultLayout,
    F961100201,
    F961100200,
  },

  data: () => ({
    selectpk: null,
  }),

  methods: {
    MasterSelectPk(pk) {
      if (pk != this.selectpk) {
        if (this.isProcessing == true) {
          return;
        }
        this.selectpk = pk;
      }
    },
  },
};
</script>

<style>
</style>