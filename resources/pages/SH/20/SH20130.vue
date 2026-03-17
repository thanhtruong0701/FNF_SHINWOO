<template>
  <v-container fluid v-resize="onResize">
    <v-row dense>
      <v-col md="3">
      </v-col>
      <v-col md="6">
        <v-row dense>
          <v-col md="12">
            <v-row class="pt-1" dense>
              <v-col md="12">
                <BaseSelect :label="$t('company')" v-model="modelVal.COMPANY" :lstData="dataList.companyList" item-text="TEXT" item-value="PK"/>
              </v-col>
            </v-row>
            <v-row class="pt-1" dense>
              <v-col md="6">
                <BaseDatePicker v-model="modelVal.FROM_DATE" :label="$t('from_date')" month today/>
              </v-col>
              <v-col md="6">
                <BaseDatePicker v-model="modelVal.TO_DATE" :label="$t('to_date')" month today/>
              </v-col>
            </v-row>
            <v-row class="pt-1" dense>
              <v-col md="6">
                <BaseSelect :label="$t('type')" v-model="modelVal.TYPE" :lstData="dataList.typeList" item-text="NAME" item-value="CODE"/>
              </v-col>
              <v-col md="6" class="d-flex justify-center">
                <BaseButton icon_type="excel" :disabled="isProcessing" @onclick="onClick('excel')"/>
                <BaseButton icon_type="pdf" :disabled="isProcessing" @onclick="onClick('pdf')"/>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-col>
      <v-col md="3">
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
  },
  data: () => ({
    dataList: {
      companyList: [],
      typeList: [],
    },
    modelVal: {
      COMPANY: null,
      FROM_DATE: null,
      TO_DATE: null,
      TYPE: null,
    },
  }),
  async created() {
    this.initDataList();
  },
  mounted() {},
  watch: {},
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
    async onClick(pos) {
      switch (pos) {
        case "excel":
          this.report("xlsx");
          break;
        case "pdf":
          this.report("pdf");
          break;
      }
    },

    async initDataList() {
      this.dataList.companyList = await this._getCompany();
      this.dataList.typeList = [{CODE: 1, NAME: this.$t("dom")}, {CODE: 2, NAME: this.$t("exp")}];
    },

    async report(type) {
      try {
        this._ExcelSaveAs(await this.$axios.$get("/report/" + "rptSH20130" + "/" + "rpt_SH20130", {
          responseType: "blob",
          params: {
            para: [{
                RPT_URL: "report/SH/20",
                RPT_FILE: "rpt_SH20130",
                FILE_TYPE: "." + type,
                COMPANY: this.modelVal.COMPANY,
                FROM_DATE: this.modelVal.FROM_DATE ? this.modelVal.FROM_DATE : "",
                TO_DATE: this.modelVal.TO_DATE ? this.modelVal.TO_DATE : "",
                TYPE: this.modelVal.TYPE ? this.modelVal.TYPE : "",
            }]
          },
        }), "rpt_SH20130_" + this.user.USER_ID + "." + type);
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },
  },
};
</script>
