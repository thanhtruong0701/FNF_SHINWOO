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
                <BaseDatePicker v-model="modelVal.ORDER_FROM_DATE" :label="$t('order_from_date')" />
              </v-col>
              <v-col md="6">
                <BaseDatePicker v-model="modelVal.ORDER_TO_DATE" :label="$t('order_to_date')" />
              </v-col>
            </v-row>
            <v-row class="pt-1" dense>
              <v-col md="6">
                <BaseDatePicker v-model="modelVal.RELEASE_FROM_DATE" :label="$t('release_from_date')" />
              </v-col>
              <v-col md="6">
                <BaseDatePicker v-model="modelVal.RELEASE_TO_DATE" :label="$t('release_to_date')" />
              </v-col>
            </v-row>
            <v-row class="pt-1" dense>
              <v-col md="12">
                <BaseSelect :label="$t('nation_of_end_customer')" v-model="modelVal.NATION_END_CUSTOMER" :lstData="dataList.nationEndCustomerList" item-text="NM" item-value="PK" :text_all="$t('all')"/>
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
      ORDER_FROM_DATE: null,
      ORDER_TO_DATE: null,
      RELEASE_FROM_DATE: null,
      RELEASE_TO_DATE: null,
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
      this.dataList.nationEndCustomerList = await this._getDataList("SP_LST_SH20120_NOCACHE", [
        "NATION_END_CUSTOMER",
      ]);
      this.dataList.companyList = await this._getCompany();
    },

    async report(type) {
      try {
        this._ExcelSaveAs(await this.$axios.$get("/report/" + "rptSH20120" + "/" + "rpt_SH20120", {
          responseType: "blob",
          params: {
            para: [{
                RPT_URL: "report/SH/20",
                RPT_FILE: "rpt_SH20120",
                FILE_TYPE: "." + type,
                COMPANY: this.modelVal.COMPANY,
                ORDER_FROM_DATE: this.modelVal.ORDER_FROM_DATE ? this.modelVal.ORDER_FROM_DATE : "",
                ORDER_TO_DATE: this.modelVal.ORDER_TO_DATE ? this.modelVal.ORDER_TO_DATE : "",
                RELEASE_FROM_DATE: this.modelVal.RELEASE_FROM_DATE ? this.modelVal.RELEASE_FROM_DATE : "",
                RELEASE_TO_DATE: this.modelVal.RELEASE_TO_DATE ? this.modelVal.RELEASE_TO_DATE : "",
                NATION_END_CUSTOMER: this.modelVal.NATION_END_CUSTOMER ? this.modelVal.NATION_END_CUSTOMER : "",
            }]
          },
        }), "rpt_SH20120_" + this.user.USER_ID + "." + type);
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },
  },
};
</script>
