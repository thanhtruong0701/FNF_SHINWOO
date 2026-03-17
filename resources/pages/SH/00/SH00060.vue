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
              <v-col md="9">
                <BaseSelect :label="$t('plant')" v-model="modelVal.PLANT" :lstData="dataList.plantList" item-text="NM" item-value="PK"/>
              </v-col>
              <v-col md="3">
                <BaseSelect :label="$t('type')" v-model="modelVal.TYPE" :lstData="dataList.typeList" item-text="NAME" item-value="CODE"/>
              </v-col>
            </v-row>
            <v-row class="pt-1" dense>
              <v-col md="12">
                <BaseInput readonly :label="$t('customer')" v-model="modelVal.CUSTOMER" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('popCustomer')">
                  <template v-slot:append>
                    <div class="d-flex">
                      <BaseIcon icon_size icon_type="popup" @click="onClick('popCustomer')" class="mr-2" />
                      <BaseIcon icon_size icon_type="reset" @click="onClick('resetCustomer')" />
                    </div>
                  </template>
                </BaseInput>
              </v-col>
            </v-row>
            <v-row class="pt-1" dense>
              <v-col md="12" class="d-flex justify-center">
                <BaseButton icon_type="excel" :disabled="isProcessing" @onclick="modelVal.CUSTOMER_PK ? onClick('excel') : showNotification('warning', $t('print_report'), $t('please_select_customer_to_print_report'))"/>
                <BaseButton icon_type="pdf" :disabled="isProcessing" @onclick="modelVal.CUSTOMER_PK ? onClick('pdf') : showNotification('warning', $t('print_report'), $t('please_select_customer_to_print_report'))"/>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-col>
      <v-col md="3">
      </v-col>
    </v-row>
    <PartnerDialog ref="refCustomer" @callBackData="callBackCustomer" />
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
  },
  data: () => ({
    dataList: {
      companyList: [],
      plantList: [],
      typeList: [],
    },
    modelVal: {
      COMPANY: null,
      PLANT: null,
      TYPE: null,
      CUSTOMER_PK: null,
      CUSTOMER: null,
    },
  }),
  async created() {
    this.initDataList();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
    async onClick(pos) {
      switch (pos) {
        case "popCustomer":
          this.$refs.refCustomer.dialogIsShow = true;
          break;
        case "resetCustomer":
          this.modelVal.CUSTOMER_PK = null;
          this.modelVal.CUSTOMER = null;
          break;
        case "excel":
          this.report("xlsx");
          break;
        case "pdf":
          this.report("pdf");
          break;
      }
    },
    
    callBackCustomer(data){
      this.modelVal.CUSTOMER_PK = data.PK;
      this.modelVal.CUSTOMER = data.PARTNER_ID + " - " + data.PARTNER_NAME;
    },

    async initDataList() {
      this.dataList.companyList = await this._getCompany();
      this.dataList.plantList = await this._getDataList("SP_LST_SH00060_NOCACHE", ["PLANT"]);
      this.dataList.typeList = [{CODE: 1, NAME: this.$t("local")}, {CODE: 2, NAME: this.$t("export")}];
    },

    async report(type) {
      let report = "rpt_SH00060_" + this.modelVal.TYPE;
      try{
        this._ExcelSaveAs(await this.$axios.$get('/dso/makereport', {responseType: "blob", params: {
          template: "report/SH/00/" + report + ".xlsx",
          excel: JSON.stringify([{
            sheet: 1,
            insertRange: [
              this.modelVal.TYPE == 1 ?
              {range: "A1:H3", proc: "SP_RPT_SH00060_M_1_NOCACHE", params: [this.modelVal.COMPANY, this.modelVal.PLANT, this.modelVal.CUSTOMER_PK]} :
              {range: "A1:I3", proc: "SP_RPT_SH00060_M_2_NOCACHE", params: [this.modelVal.COMPANY, this.modelVal.PLANT, this.modelVal.CUSTOMER_PK]}
            ],
            insertRange2: [
              this.modelVal.TYPE == 1 ?
              {range: "A5:H5", proc: "SP_RPT_SH00060_D_1_NOCACHE", params: [this.modelVal.COMPANY, this.modelVal.PLANT, this.modelVal.CUSTOMER_PK]} : 
              {range: "A6:I7", proc: "SP_RPT_SH00060_D_2_NOCACHE", params: [this.modelVal.COMPANY, this.modelVal.PLANT, this.modelVal.CUSTOMER_PK]}
            ]
          }]),
          convert: type}
        }), report + "." + type);
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },

    // async report(type) {
    //   try {
    //     this._ExcelSaveAs(await this.$axios.$get("/report/" + "rptSH00060" + "/" + "rpt_SH00060", {
    //       responseType: "blob",
    //       params: {
    //         para: [{
    //             RPT_URL: "report/SH/00",
    //             RPT_FILE: "rpt_SH00060",
    //             FILE_TYPE: "." + type,
    //             COMPANY: this.modelVal.COMPANY,
    //             CUSTOMER_PK: this.modelVal.CUSTOMER_PK ? this.modelVal.CUSTOMER_PK : "",
    //         }]
    //       },
    //     }), "rpt_SH00060_" + this.user.USER_ID + "." + type);
    //   } catch (e) {
    //     this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
    //   }
    // },
  },
};
</script>
