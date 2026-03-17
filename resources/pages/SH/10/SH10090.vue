<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card class="px-1 pt-2">
      <v-row no-gutters>
        <v-col md="4">
          <BaseInput
            :label="$t('customer')"
            readonly
            v-model="txtCustomerName"
            @dblClick="onGetCustomer"
          />
        </v-col>
        <v-col md="3">
          <BaseInput
            :label="$t('po_no')"
            v-model="txtPONo"
            @keyPressEnter="OnSearch"
          />
        </v-col>
        <v-col md="3">
          <BaseInput
            :label="$t('req_prod_no')"
            v-model="txtReqProdNo"
            @keyPressEnter="OnSearch"
          />
        </v-col>
        <v-col md="1">
          <BaseButton
            btn_type="icon"
            icon_type="search"
            :btn_text="$t('search')"
            @onclick="OnSearch"
          />
        </v-col>
      </v-row>
      <v-row>
        <v-col md="2">
          <BaseDatePicker v-model="fromDate" :label="$t('from_date')" default />
        </v-col>
        <v-col md="2">
          <BaseDatePicker v-model="toDate" :label="$t('to_date')" default />
        </v-col>
        <v-col md="3">
          <BaseSelect
            :label="$t('plant')"
            :lstData="plantList"
            item-text="NAME"
            item-value="CODE"
            v-model="selectedPlant"
          />
        </v-col>
      </v-row>
      <v-row no-gutters>
        <v-col md="12">
          <DataGridView
            column-resizing-mode="widget"
            ref="grdMaster"
            sel_procedure="lg_sel_sh10090"
            select_mode="MultipleHideBox"
            :auto_load="false"
            :max_height="limitHeight / 2"
            @cellClick="onGridMaterClick"
            :filter_paras="[
              this.fromDate,
              this.toDate,
              this.customerPK,
              this.txtPONo,
              this.txtReqProdNo,
              this.selectedPlant,
            ]"
            :header="headerOne"
          />
        </v-col>
      </v-row>
      <v-row no-gutters>
        <v-col md="7">
          <DataGridView
            column-resizing-mode="widget"
            ref="grdDetail"
            sel_procedure="lg_sel_sh10090_detail"
            select_mode="MultipleHideBox"
            :auto_load="false"
            :max_height="limitHeight / 2"
            :filter_paras="[this.tsa_saleorder_pk, this.release_date]"
            :header="headerTwo"
          />
        </v-col>
        <v-col md="5">
          <v-card class="pa-1" color="grey lighten-2">
            <v-row no-gutters>
              <v-col md="12" class="d-flex justify-end">
                <BaseButton
                  btn_type="icon"
                  icon_type="delete"
                  :btn_text="$t('delete')"
                  @onclick="deletePayment"
                />
                <BaseButton
                  btn_type="icon"
                  icon_type="save"
                  :btn_text="$t('save')"
                  @onclick="savePayment"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col md="3">
                <BaseDatePicker
                  v-model="mstData.DOC_DATE"
                  :label="$t('doc_date')"
                />
              </v-col>
              <v-col md="3">
                <BaseDatePicker
                  v-model="mstData.NEGO_DATE"
                  :label="$t('nego_date')"
                />
              </v-col>
              <v-col md="3">
                <BaseDatePicker
                  v-model="mstData.DUE_DATE"
                  :label="$t('due_date')"
                />
              </v-col>
              <v-col md="3">
                <BaseDatePicker
                  v-model="mstData.PAID_DATE"
                  :label="$t('pay_date')"
                />
              </v-col>
            </v-row>
            <v-row no-gutters>
              <v-col md="12">
                <BaseInput
                  v-model="mstData.BANK_REF_NO"
                  :label="$t('bank_ref_no')"
                />
              </v-col>
            </v-row>
            <v-row>
              <v-col md="12">
                <BaseTextarea
                  rows="3"
                  v-model="mstData.DESCRIPTION"
                  :label="$t('remark')"
                />
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-card>
    <partner-dialog ref="refPartnerDialog" @callBackData="mappingPartner" />
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    partnerDialog: () => import("@/components/dialog/PartnerDialog"),
  },
  data: () => ({
    companyList: [],
    sizeList: [],
    selectedSize: null,
    fromDate: null,
    toDate: null,
    printTypeList: [],
    selectedPrintType: "",
    plantList: [],
    selectedPlant: "",
    galetinTypeList: [],
    selectedGaletinType: null,
    txtCustomerName: "",
    customerPK: "",
    txtPONo: "",
    txtReqProdNo: "",
    tsa_saleorder_pk: "",
    release_date: "",
    pay_term: "",
    item_eta: "",
    mstData: {},
  }),
  async mounted() {
    // this.companyList= await this._getCompanyByUser(this.user.PK);
    // this.selectedCompany = this.companyList[0]["PK"];
    this.getPlant();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return Math.floor((this.formContainerHeight*85)/100);
    },
    headerOne() {
      return [
        {
          dataField: 'SLIP_NO',
          caption: this.$t('req_prod_no'),
          allowEditing: false,
        },
        {
          dataField: 'DELI_DATE',
          caption: this.$t('release_date'),
          allowEditing: false,
          dataType: 'date',
        },
        {
          dataField: 'ITEM_ETA',
          caption: this.$t('eta'),
          allowEditing: false,
          dataType: 'date',
        },
        {
          dataField: 'PARTNER_NAME',
          caption: this.$t('customer'),
          allowEditing: false,
        },
        {
          dataField: 'PO_NO',
          caption: this.$t('po_no'),
          allowEditing: false,
        },
        {
          dataField: 'PAY_TERM_NAME',
          caption: this.$t('payment_term'),
          allowEditing: false,
        },
        {
          dataField: 'AMOUNT',
          caption: this.$t('amount2'),
          allowEditing: false,
        },
        {
          dataField: 'PLANT',
          caption: this.$t('plant'),
          allowEditing: false,
        }
      ]
    },
    headerTwo() {
      return [
        {
          dataField: 'ITEM_CODE',
          caption: this.$t('item_code'),
          allowEditing: false,
        },
        {
          dataField: 'DELI_DATE',
          caption: this.$t('release_date'),
          allowEditing: false,
          dataType: 'date',
        },
        {
          dataField: 'ITEM_ETA',
          caption: this.$t('eta'),
          allowEditing: false,
          dataType: 'date',
        },
        {
          dataField: 'DELI_METHOD',
          caption: this.$t('transport_by'),
          allowEditing: false,
        },
        {
          dataField: 'ORD_QTY',
          caption: this.$t('ord_qty'),
          allowEditing: false,
          summaryType: 'sum',
          formatFloat: '0',
        },
        {
          dataField: 'AMOUNT',
          caption: this.$t('amount'),
          allowEditing: false,
          summaryType: 'sum',
          formatFloat: '2',
        },
        {
          dataField: 'AMOUNT_2',
          caption: this.$t('amount2'),
          allowEditing: false,
          summaryType: 'sum',
          formatFloat: '2',
        }
      ]
    }
  },
  methods: {
    initMstData() {
      this.mstData = {
        _rowstatus: "i",
        PK: "",
        TSA_SALEORDER_PK: "",
        DOC_DATE: "",
        NEGO_DATE: "",
        DUE_DATE: "",
        PAID_DATE: "",
        BANK_REF_NO: "",
        DESCRIPTION: "",
        RELEASE_DT: "",
        PAYMENT_TERM: "",
        ETA_DT: "",
      };
    },
    async getPayment() {
      const dso = {
        type: "control",
        selpro: "lg_sel_sh10090_payment",
        para: [this.tsa_saleorder_pk, this.release_date],
      };
      const result = await this._dsoCall(dso, "select");
      if (result && result.PK > 0) {
        this.mstData = result;
        this.mstData.PAYMENT_TERM = this.pay_term;
        this.mstData.ETA_DT = this.item_eta;
        this.mstData._rowstatus = "u";
      } else {
        this.initMstData();
        this.mstData.TSA_SALEORDER_PK = this.tsa_saleorder_pk;
        this.mstData.RELEASE_DT = this.release_date;
        this.mstData.PAYMENT_TERM = this.pay_term;
        this.mstData.ETA_DT = this.item_eta;
      }
    },
    async savePayment() {
      const dso = {
        type: "control",
        selpro: "lg_sel_sh10090_payment",
        updpro: "lg_upd_sh10090_payment",
        para1: [this.tsa_saleorder_pk, this.release_date],
        elname: [
          "_rowstatus",
          "PK",
          "TSA_SALEORDER_PK",
          "DOC_DATE",
          "NEGO_DATE",
          "DUE_DATE",
          "PAID_DATE",
          "BANK_REF_NO",
          "DESCRIPTION",
          "RELEASE_DT",
          "PAYMENT_TERM",
          "ETA_DT",
        ],
        data: this.mstData,
      };
      const result = await this._dsoCall(dso, "update");
      if (result) {
        this.mstData = result;
        this.showNotification(
          "success",
          this.$t("data_updated_successfull"),
          "",
          3000
        );
      }
    },
    async deletePayment() {
      const dso = {
        type: "control",
        selpro: "lg_sel_sh10090_payment",
        updpro: "lg_upd_sh10090_payment",
        para1: [this.tsa_saleorder_pk, this.release_date],
        elname: [
          "_rowstatus",
          "PK",
          "TSA_SALEORDER_PK",
          "DOC_DATE",
          "NEGO_DATE",
          "DUE_DATE",
          "PAID_DATE",
          "BANK_REF_NO",
          "DESCRIPTION",
          "RELEASE_DT",
          "PAYMENT_TERM",
          "ETA_DT",
        ],
        data: this.mstData,
      };
      this.mstData._rowstatus = "d";
      const result = await this._dsoCall(dso, "update");
      if (result) {
        this.showNotification(
          "success",
          this.$t("delete_data_successfull"),
          "",
          3000
        );
        this.initMstData();
      }
    },
    mappingPartner(item) {
      this.txtCustomerName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
      this.customerPK = item.PK;
    },
    onGetCustomer() {
      this.$refs.refPartnerDialog.dialogIsShow = true;
    },
    async getPlant() {
      const dso = {
        type: "list",
        selpro: "lg_sel_tco_busplace_factory",
        para: ["", "'',F1,F2"], //type array[]
      };
      const result = await this._dsoCall(dso, "select");
      this.plantList = result ? result : [];
    },
    async OnSearch() {
      this.$refs.grdMaster.loadData();
    },
    async OnSearchDetail() {
      this.$refs.grdDetail.loadData();
      this.getPayment();
    },
    async onGridMaterClick(e) {
      this.tsa_saleorder_pk = e.data.PK;
      this.release_date = e.data.DELI_DATE;
      this.item_eta = e.data.ITEM_ETA;
      this.pay_term = e.data.PAY_TERM;
      this.OnSearchDetail();
    },
  },
};
</script>
