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
              <v-col md="6">
                <BaseInput readonly :label="$t('purchaser')" v-model="modelVal.PURCHASER" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('popPurchaser')">
                  <template v-slot:append>
                    <div class="d-flex">
                      <BaseIcon icon_size icon_type="popup" @click="onClick('popPurchaser')" class="mr-2" />
                      <BaseIcon icon_size icon_type="reset" @click="onClick('resetPurchaser')" />
                    </div>
                  </template>
                </BaseInput>
              </v-col>
              <v-col md="6">
                <BaseInput readonly :label="$t('end_customer')" v-model="modelVal.END_CUSTOMER" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('popEndCustomer')">
                  <template v-slot:append>
                    <div class="d-flex">
                      <BaseIcon icon_size icon_type="popup" @click="onClick('popEndCustomer')" class="mr-2" />
                      <BaseIcon icon_size icon_type="reset" @click="onClick('resetEndCustomer')" />
                    </div>
                  </template>
                </BaseInput>
              </v-col>
            </v-row>
            <v-row class="pt-1" dense>
              <v-col md="6">
                <BaseSelect :label="$t('nation_of_purchaser')" v-model="modelVal.NATION_PURCHASER" :lstData="dataList.nationPurchaserList" item-text="NM" item-value="PK" :text_all="$t('all')"/>
              </v-col>
              <v-col md="6">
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
    <PartnerDialog ref="refPurchaser" @callBackData="callBackPurchaser" />
    <PartnerDialog ref="refEndCustomer" @callBackData="callBackEndCustomer" />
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
      nationPurchaserList: [],
      nationEndCustomerList: [],
      companyList: [],
    },
    modelVal: {
      COMPANY: null,
      ORDER_FROM_DATE: null,
      ORDER_TO_DATE: null,
      RELEASE_FROM_DATE: null,
      RELEASE_TO_DATE: null,
      PURCHASER_PK: null,
      PURCHASER: null,
      NATION_PURCHASER: null,
      END_CUSTOMER_PK: null,
      END_CUSTOMER: null,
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
        case "popPurchaser":
          this.$refs.refPurchaser.dialogIsShow = true;
          break;
        case "popEndCustomer":
          this.$refs.refEndCustomer.dialogIsShow = true;
          break;
        case "resetPurchaser":
          this.modelVal.PURCHASER_PK = null;
          this.modelVal.PURCHASER = null;
          break;
        case "resetEndCustomer":
          this.modelVal.END_CUSTOMER_PK = null;
          this.modelVal.END_CUSTOMER = null;
          break;
        case "excel":
          this.report("xlsx");
          break;
        case "pdf":
          this.report("pdf");
          break;
      }
    },
    
    callBackPurchaser(data){
      this.modelVal.PURCHASER_PK = data.PK;
      this.modelVal.PURCHASER = data.PARTNER_ID + " - " + data.PARTNER_NAME;
    },
    
    callBackEndCustomer(data){
      this.modelVal.END_CUSTOMER_PK = data.PK;
      this.modelVal.END_CUSTOMER = data.PARTNER_ID + " - " + data.PARTNER_NAME;
    },

    async initDataList() {
      this.dataList.nationPurchaserList = await this._getDataList("SP_LST_SH20100_NOCACHE", [
        "NATION_PURCHASER",
      ]);
      this.dataList.nationEndCustomerList = await this._getDataList("SP_LST_SH20100_NOCACHE", [
        "NATION_END_CUSTOMER",
      ]);
      this.dataList.companyList = await this._getCompany();
    },

    async report(type) {
      try {
        this._ExcelSaveAs(await this.$axios.$get("/report/" + "rptSH20100" + "/" + "rpt_SH20100", {
          responseType: "blob",
          params: {
            para: [{
                RPT_URL: "report/SH/20",
                RPT_FILE: "rpt_SH20100",
                FILE_TYPE: "." + type,
                COMPANY: this.modelVal.COMPANY,
                ORDER_FROM_DATE: this.modelVal.ORDER_FROM_DATE ? this.modelVal.ORDER_FROM_DATE : "",
                ORDER_TO_DATE: this.modelVal.ORDER_TO_DATE ? this.modelVal.ORDER_TO_DATE : "",
                RELEASE_FROM_DATE: this.modelVal.RELEASE_FROM_DATE ? this.modelVal.RELEASE_FROM_DATE : "",
                RELEASE_TO_DATE: this.modelVal.RELEASE_TO_DATE ? this.modelVal.RELEASE_TO_DATE : "",
                PURCHASER_PK: this.modelVal.PURCHASER_PK ? this.modelVal.PURCHASER_PK : "",
                NATION_PURCHASER: this.modelVal.NATION_PURCHASER ? this.modelVal.NATION_PURCHASER : "",
                END_CUSTOMER_PK: this.modelVal.END_CUSTOMER_PK ? this.modelVal.END_CUSTOMER_PK : "",
                NATION_END_CUSTOMER: this.modelVal.NATION_END_CUSTOMER ? this.modelVal.NATION_END_CUSTOMER : "",
            }]
          },
        }), "rpt_SH20100_" + this.user.USER_ID + "." + type);
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },
  },
};
</script>
