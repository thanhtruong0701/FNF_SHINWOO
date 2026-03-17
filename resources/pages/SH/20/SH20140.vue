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
              <v-col md="10">
                <BaseSelect :label="$t('nation_of_end_customer')" v-model="modelVal.NATION_END_CUSTOMER" :lstData="dataList.nationEndCustomerList" item-text="NM" item-value="PK" :text_all="$t('all')"/>
              </v-col>
              <v-col md="2">
                <BaseDatePicker v-model="modelVal.DATE" :label="$t('date')" year today/>
              </v-col>
            </v-row>
            <v-row class="pt-1" dense>
              <v-col md="12" class="d-flex justify-center">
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
      nationEndCustomerList: [],
      companyList: [],
    },
    modelVal: {
      COMPANY: null,
      DATE: null,
      NATION_END_CUSTOMER: null,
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
      this.dataList.nationEndCustomerList = await this._getDataList("SP_LST_SH20140_NOCACHE", [
        "NATION_END_CUSTOMER",
      ]);
    },

    async report(type) {
      try {
        this._ExcelSaveAs(await this.$axios.$get("/report/" + "rptSH20140" + "/" + "rpt_SH20140", {
          responseType: "blob",
          params: {
            para: [{
                RPT_URL: "report/SH/20",
                RPT_FILE: "rpt_SH20140",
                FILE_TYPE: "." + type,
                COMPANY: this.modelVal.COMPANY,
                DATE: this.modelVal.DATE ? this.modelVal.DATE : "",
                NATION_END_CUSTOMER: this.modelVal.NATION_END_CUSTOMER ? this.modelVal.NATION_END_CUSTOMER : "",
            }]
          },
        }), "rpt_SH20140_" + this.user.USER_ID + "." + type);
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },
  },
};
</script>
