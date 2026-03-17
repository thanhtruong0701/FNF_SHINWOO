<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card>
      <v-row>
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
        <v-col md="3" class="d-flex justify-content-end">
          <BaseButton
            btn_type="icon"
            icon_type="search"
            :btn_text="$t('search')"
            @onclick="OnSearch"
          />
          <BaseButton
            btn_type="icon"
            icon_type="new"
            :btn_text="$t('new')"
            @onclick="OnNew"
          />
          <BaseButton
            btn_type="icon"
            icon_type="delete"
            :btn_text="$t('delete')"
            @onclick="OnDelete"
          />
          <BaseButton
            btn_type="icon"
            icon_type="save"
            :btn_text="$t('save')"
            @onclick="OnSave"
          />
        </v-col>
      </v-row>
      <v-row no-gutters>
        <v-col md="8">
          <v-row>
            <v-col md="3">
              <BaseDatePicker
                v-model="fromDate"
                :label="$t('from_date_order')"
                pretoday="30"
              />
            </v-col>
            <v-col md="3">
              <BaseDatePicker
                v-model="toDate"
                :label="$t('to_date_order')"
                default
              />
            </v-col>
            <v-col md="3">
              <BaseDatePicker
                v-model="fromDateReq"
                :label="$t('from_date_req')"
                pretoday="30"
              />
            </v-col>
            <v-col md="3">
              <BaseDatePicker
                v-model="toDateReq"
                :label="$t('to_date_req')"
                default
              />
            </v-col>
          </v-row>
          <v-row>
            <v-col md="6">
              <BaseInput
                :label="$t('customer')"
                readonly
                v-model="txtCustomerName"
                @dblClick="onGetCustomer"
              />
            </v-col>
            <v-col md="3">
              <BaseInput
                :label="$t('item')"
                v-model="txtItem"
                @onKeyPressEnter="OnSearch"
              />
            </v-col>
            <v-col md="3">
              <p style="color:red">{{ totalRows + " " + $t("rows") }}</p>
            </v-col>
          </v-row>
        </v-col>
        <v-col md="4">
          <v-row no-gutters>
            <v-col md="12">
              <DataGridView
                column-resizing-mode="widget"
                ref="grdData2"
                sel_procedure="LG_SEL_SH10050_2"
                upd_procedure="LG_UPD_SH10050_2"
                select_mode="MultipleHideBox"
                :auto_load="false"
                max_height="100"
                :filter_paras="[this.tsa_saleorderd_pk]"
                :update_paras="[
                  'PK',
                  'TSA_SALEORDERD_PK',
                  'RQST_NO',
                  'TCO_ITEM_PK',
                  'DELI_DATE',
                  'DELI_QTY',
                ]"
                :header="[
                  {
                    dataField: 'DELI_DATE',
                    caption: this.$t('est_rel_date'),
                    allowEditing: true,
                    dataType: 'date',
                  },
                  {
                    dataField: 'DELI_QTY',
                    caption: this.$t('inst_qty'),
                    allowEditing: true,
                    formatFloat: '0',
                  },
                ]"
              />
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row no-gutters>
        <v-col md="12">
          <DataGridView
            column-resizing-mode="widget"
            ref="grdData"
            sel_procedure="LG_SEL_SH10050"
            upd_procedure=""
            select_mode="MultipleHideBox"
            :auto_load="false"
            :max_height="limitHeight"
            @rowCount="rowCount"
            @cellClick="onCellClick"
            :filter_paras="[
              this.selectedCompany,
              this.fromDate,
              this.toDate,
              this.fromDateReq,
              this.toDateReq,
              this.customerPK,
              this.txtItem,
              this.selectedDepartment,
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
                caption: this.$t('ord_date'),
                allowEditing: false,
                dataType: 'date',
              },
              {
                dataField: 'ITEM_ETD',
                caption: this.$t('req_deli_date'),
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
                dataField: 'COLOR_SIZE',
                caption: this.$t('size'),
                allowEditing: false,
              },
              {
                dataField: 'STOCK_PRT',
                caption: this.$t('stock_prt'),
                allowEditing: false,
                formatFloat: '0',
              },
              {
                dataField: 'STOCK_UNPRT',
                caption: this.$t('stock_unprt'),
                allowEditing: false,
                formatFloat: '0',
              },
              {
                dataField: 'ORD_QTY',
                caption: this.$t('ord_qty'),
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
                dataField: 'AMOUNT',
                caption: this.$t('amount'),
                allowEditing: false,
                formatFloat: '2',
              },
              {
                dataField: 'VAT_RATE',
                caption: this.$t('vat_rate'),
                allowEditing: false,
                formatFloat: '0',
              },
              {
                dataField: 'TAKEOUT_QTY',
                caption: this.$t('deli_qty'),
                allowEditing: false,
                formatFloat: '0',
              },
              {
                dataField: 'UNDELI',
                caption: this.$t('undeli_qty'),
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
    selectedCompany: "",
    fromDate: null,
    toDate: null,
    plantList: [],
    selectedPlant: "",
    txtCustomerName: "",
    customerPK: "",
    txtItem: "",
    departmentList: [],
    selectedDepartment: "",
    fromDateReq: "",
    toDateReq: "",
    totalRows: 0,
    tsa_saleorderd_pk: "",
    rqst_no: "",
    tco_item_pk: "",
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
      return this.windowHeight - 220;
    },
  },
  methods: {
    async onCellClick(e) {
      this.tsa_saleorderd_pk = e.data.PK;
      this.tco_item_pk = e.data.TCO_ITEM_PK;
      this.rqst_no = e.data.SLIP_NO;
      this.$refs.grdData2.loadData();
    },
    OnNew() {
      this.$refs.grdData2.addRowStruct({
        TSA_SALEORDERD_PK: this.tsa_saleorderd_pk,
        TCO_ITEM_PK: this.tco_item_pk,
        RQST_NO: this.rqst_no,
      });
    },
    OnDelete() {
      this.$refs.grdData2.deleteRows();
    },
    async OnSave() {
      this.$refs.grdData2.saveData();
    },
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
  },
};
</script>
