<template>
  <v-container fluid v-resize="onResize">
    <v-row dense>
      <v-col md="3">
        <BaseSelect
          :label="$t('company')"
          :lstData="companyList"
          item-text="TEXT"
          item-value="PK"
          v-model="selectedCompany"
        />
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
      <v-col md="3">
        <BaseSelect
          :label="$t('department')"
          :lstData="departmentList"
          item-text="TEXT"
          item-value="PK"
          v-model="selectedDepartment"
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
        <BaseDatePicker
          v-model="fromDate"
          :label="$t('from_date_order')"
          pretoday="30"
        />
      </v-col>
      <v-col md="2">
        <BaseDatePicker
          v-model="toDate"
          :label="$t('to_date_order')"
          default
        />
      </v-col>
      <v-col md="2">
        <BaseDatePicker
          v-model="fromDateReq"
          :label="$t('from_date_req')"
          pretoday="30"
        />
      </v-col>
      <v-col md="2">
        <BaseDatePicker
          v-model="toDateReq"
          :label="$t('to_date_req')"
          default
        />
      </v-col>
      <v-col md="2">
        <BaseInput
          :label="$t('item_code')"
          v-model="txtItem"
          @keyPressEnter="OnSearch"
        />
      </v-col>
    </v-row>
    <v-row>
      <v-col md="4">
        <BaseInput
          :label="$t('customer')"
          readonly
          v-model="txtCustomerName"
          @dblClick="onGetCustomer"
        />
      </v-col>
      <v-col md="2">
        <BaseSelect
          :label="$t('status')"
          :lstData="statusList"
          item-text="NAME"
          item-value="CODE"
          v-model="selectedStatus"
        />
      </v-col>
      <v-col md="2">
        <BaseInput
          :label="$t('c_color')"
          v-model="txtColor"
          @keyPressEnter="OnSearch"
        />
      </v-col>
      <v-col md="2">
        <p style="color:red">{{ totalRows + " " + $t("rows") }}</p>
      </v-col>
    </v-row>
    <v-row no-gutters>
      <v-col md="12">
        <DataGridView
          column-resizing-mode="widget"
          ref="grdData"
          sel_procedure="LG_SEL_SH10020"
          select_mode="MultipleHideBox"
          :auto_load="false"
          :max_height="limitHeight"
          @rowCount="rowCount"
          :filter_paras="[
            this.selectedCompany,
            this.fromDate,
            this.toDate,
            this.fromDateReq,
            this.toDateReq,
            this.selectedStatus,
            this.customerPK,
            this.txtItem,
            this.selectedDepartment,
            this.txtColor,
            this.selectedPlant,
          ]"
          :header="[
            {
              dataField: 'SLIP_NO',
              caption: this.$t('slip_no'),
              allowEditing: false,
            },
            {
              dataField: 'ORDER_DT',
              caption: this.$t('order_date'),
              allowEditing: false,
              dataType: 'date',
            },
            {
              dataField: 'DELIVERY',
              caption: this.$t('deli_date'),
              allowEditing: false,
              dataType: 'date',
            },
            {
              dataField: 'CUSTOMER_ID',
              caption: this.$t('customer_id'),
              allowEditing: false,
            },
            {
              dataField: 'CUSTOMER_NM',
              caption: this.$t('customer'),
              allowEditing: false,
            },
            {
              dataField: 'ITEM_CODE',
              caption: this.$t('item_code'),
              allowEditing: false,
            },
            {
              dataField: 'ITEM_NAME',
              caption: this.$t('item_name'),
              allowEditing: false,
            },
            {
              dataField: 'ITEM_UNIT',
              caption: this.$t('unit'),
              allowEditing: false,
            },
            {
              dataField: 'ITEM_SIZE',
              caption: this.$t('size'),
              allowEditing: false,
            },
            {
              dataField: 'ORD_QTY',
              caption: this.$t('req_qty'),
              allowEditing: false,
              formatFloat: '0',
            },
            {
              dataField: 'UNIT_PRICE',
              caption: this.$t('price'),
              allowEditing: false,
              formatFloat: '2',
            },
            {
              dataField: 'TAKEOUT_PLAN_QTY',
              caption: this.$t('deli_qty'),
              allowEditing: false,
              formatFloat: '0',
            },
            {
              dataField: 'CANCEL_QTY',
              caption: this.$t('cancel_qty'),
              allowEditing: false,
              formatFloat: '0',
            },
            {
              dataField: 'PLANT',
              caption: this.$t('plant'),
              allowEditing: false,
            },
          ]"
        />
      </v-col>
    </v-row>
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
    statusList: [],
    selectedStatus: null,
    fromDate: null,
    toDate: null,
    plantList: [],
    selectedPlant: "",
    txtCustomerName: "",
    customerPK: "",
    txtItem: "",
    txtColor: "",
    departmentList: [],
    selectedDepartment: "",
    fromDateReq: "",
    toDateReq: "",
    totalRows: 0,
  }),
  async mounted() {
    this.companyList = await this._getCompanyByUser(this.user.PK);
    this.selectedCompany = this.companyList[0]["PK"];
    this.departmentList = await this._getOrg(this.selectedCompany);
    this.statusList = [
      { CODE: "ALL", NAME: this.$t("select_all") },
      { CODE: 10, NAME: this.$t("process") },
      { CODE: 20, NAME: this.$t("completed") },
    ];
    this.getPlant();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return Math.floor((this.formContainerHeight*75)/100);
    },
  },
  methods: {
    rowCount(rows) {
      this.totalRows = rows;
    },
    async getPlant() {
      const dso = {
        type: "list",
        selpro: "lg_sel_tco_busplace_factory",
        para: ["", "F1,F2"], //type array[]
      };
      const result = await this._dsoCall(dso, "select");
      this.plantList = result ? result : [];
    },
    mappingPartner(item) {
      this.txtCustomerName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
      this.customerPK = item.PK;
    },
    onGetCustomer() {
      this.$refs.refPartnerDialog.dialogIsShow = true;
    },

    async OnSearch() {
      this.$refs.grdData.loadData();
    },
    async printBill() {},
  },
};
</script>
