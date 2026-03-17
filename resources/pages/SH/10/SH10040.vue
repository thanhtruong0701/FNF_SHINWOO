<template>
  <v-container fluid class="px-0 pt-0">
    <v-row dense>
      <v-col md="4" cols="4" class="align-self-center">
        <v-btn-toggle
          dense
          mandatory
          :color="currentTheme"
          v-model="selectedTab"
        >
          <v-btn value="tabByOneCustomer">{{ $t("by_one_customer") }}</v-btn>
          <v-btn value="tabByDivision">{{ $t("by_division") }}</v-btn>
          <v-btn value="tabByAllCustomer">{{ $t("by_all_customer") }}</v-btn>
          <v-btn value="tabByItem">{{ $t("by_item") }}</v-btn>
        </v-btn-toggle>
      </v-col>
    </v-row>
    <!-- Data Table -->
    <v-row dense align="center" justify="center">
      <v-col cols="12" class="py-0">
        <v-card
          class="py-0"
          tile
          v-resize="onResize"
          v-show="selectedTab == 'tabByOneCustomer'"
        >
          <v-row>
            <v-col md="4">
              <v-row no-gutters>
                <v-col md="12">
                  <v-row>
                    <v-col md="5">
                      <BaseDatePicker
                        v-model="fromDate"
                        :label="$t('from_date_order')"
                        pretoday="30"
                      />
                    </v-col>
                    <v-col md="5">
                      <BaseDatePicker
                        v-model="toDate"
                        :label="$t('to_date_order')"
                        default
                      />
                    </v-col>
                    <v-col md="2" class="d-flex justify-content-end">
                      <BaseButton
                        btn_type="icon"
                        icon_type="search"
                        :btn_text="$t('search')"
                        @onclick="OnSearch"
                      />
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col md="12">
                  <BaseInput
                    :label="$t('customer')"
                    v-model="txtCustomer"
                    @onPressEnter="OnSearch"
                  />
                </v-col>
              </v-row>
              <v-row>
                <v-col md="12">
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
                    ref="grdByOneCust"
                    :header="[
                      {
                        dataField: 'PARTNER_ID',
                        caption: this.$t('partner_id'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'PARTNER_NAME',
                        caption: this.$t('partner_name'),
                        allowEditing: false,
                      },
                    ]"
                    sel_procedure="lg_sel_sh10040_one_cust"
                    select_mode="Single"
                    :filter_paras="[
                      this.fromDate,
                      this.toDate,
                      this.txtCustomer,
                      this.selectedPlant,
                    ]"
                    :is_allow_paste="false"
                    :max_height="limitHeight - 100"
                    @cellClick="grdByOneCustClick"
                    :filterRow="false"
                  />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="8">
              <v-row>
                <v-col md="6">
                  <BaseInput
                    :label="$t('po_no')"
                    v-model="txtPO"
                    @onPressEnter="OnSearchDetailOneCust"
                  />
                </v-col>
                <v-col md="5">
                  <BaseInput
                    :label="$t('item')"
                    v-model="txtItem"
                    @onPressEnter="OnSearchDetailOneCust"
                  />
                </v-col>
                <v-col md="1">
                  <BaseButton
                    btn_type="icon"
                    icon_type="excel"
                    :btn_text="$t('excel')"
                    @onclick="OnExportExcel(1)"
                  />
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col md="12">
                  <DataGridView
                    ref="grdByOneCustDetail"
                    :header="[
                      {
                        dataField: 'SLIP_NO',
                        caption: this.$t('slip_no'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'OUT_DATE',
                        caption: this.$t('out_date'),
                        allowEditing: false,
                        dataType: 'date',
                      },
                      {
                        dataField: 'PO_NO',
                        caption: this.$t('po_no'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'SEQ',
                        caption: this.$t('seq'),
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
                        dataField: 'T_SIZE',
                        caption: this.$t('t_size'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'COLOR',
                        caption: this.$t('color'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'UOM',
                        caption: this.$t('uom'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'OUT_QTY',
                        caption: this.$t('out_qty'),
                        allowEditing: false,
                        summaryType: 'sum',
                        formatFloat: '0',
                      },
                      {
                        dataField: 'UNIT_PRICE',
                        caption: this.$t('unit_price'),
                        allowEditing: false,
                        formatFloat: '2',
                      },
                      {
                        dataField: 'ITEM_AMOUNT',
                        caption: this.$t('item_amount'),
                        allowEditing: false,
                        summaryType: 'sum',
                        formatFloat: '2',
                      },
                      {
                        dataField: 'TAX_AMOUNT',
                        caption: this.$t('tax_amount'),
                        allowEditing: false,
                        summaryType: 'sum',
                        formatFloat: '2',
                      },
                      {
                        dataField: 'TOTAL_AMOUNT',
                        caption: this.$t('total_amount'),
                        allowEditing: false,
                        summaryType: 'sum',
                        formatFloat: '2',
                      },
                      {
                        dataField: 'TR_CCY',
                        caption: this.$t('tr_ccy'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'PLANT',
                        caption: this.$t('plan'),
                        allowEditing: false,
                      },
                    ]"
                    sel_procedure="lg_sel_sh10040_detail"
                    select_mode="Single"
                    :filter_paras="[
                      this.tco_partner_pk,
                      this.fromDate,
                      this.toDate,
                      this.txtPO,
                      this.txtItem,
                    ]"
                    :is_allow_paste="false"
                    :max_height="limitHeight"
                    :filterRow="false"
                  />
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-card>
        <v-card
          class="py-0"
          tile
          v-resize="onResize"
          v-show="selectedTab == 'tabByDivision'"
        >
          <v-row>
            <v-col md="4">
              <v-row no-gutters>
                <v-col md="12">
                  <v-row>
                    <v-col md="5">
                      <BaseDatePicker
                        v-model="fromDate"
                        :label="$t('from_date_order')"
                        pretoday="30"
                      />
                    </v-col>
                    <v-col md="5">
                      <BaseDatePicker
                        v-model="toDate"
                        :label="$t('to_date_order')"
                        default
                      />
                    </v-col>
                    <v-col md="2" class="d-flex justify-content-end">
                      <BaseButton
                        btn_type="icon"
                        icon_type="search"
                        :btn_text="$t('search')"
                        @onclick="OnSearch"
                      />
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col md="12">
                  <BaseInput
                    :label="$t('division')"
                    v-model="txtDivision"
                    @onPressEnter="OnSearch"
                  />
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col md="12">
                  <DataGridView
                    ref="grdByDivision"
                    :header="[
                      {
                        dataField: 'LEVEL',
                        caption: this.$t('level'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'GRP',
                        caption: this.$t('group'),
                        allowEditing: false,
                      },
                    ]"
                    sel_procedure="lg_sel_sh10040_div"
                    select_mode="Single"
                    :filter_paras="[this.txtDivision]"
                    :is_allow_paste="false"
                    :max_height="limitHeight"
                    @cellClick="grdByDivisionClick"
                    :filterRow="false"
                  />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="8">
              <v-row>
                <v-col md="6">
                  <BaseInput
                    :label="$t('po_no')"
                    v-model="txtPO"
                    @onPressEnter="OnSearchDetailOneCust"
                  />
                </v-col>
                <v-col md="5">
                  <BaseInput
                    :label="$t('item')"
                    v-model="txtItem"
                    @onPressEnter="OnSearchDetailOneCust"
                  />
                </v-col>
                <v-col md="1">
                  <BaseButton
                    btn_type="icon"
                    icon_type="excel"
                    :btn_text="$t('excel')"
                    @onclick="OnExportExcel(2)"
                  />
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col md="12">
                  <DataGridView
                    ref="grdByDivDetail"
                    :header="[
                      {
                        dataField: 'SLIP_NO',
                        caption: this.$t('slip_no'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'OUT_DATE',
                        caption: this.$t('out_date'),
                        allowEditing: false,
                        dataType: 'date',
                      },
                      {
                        dataField: 'PO_NO',
                        caption: this.$t('po_no'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'SEQ',
                        caption: this.$t('seq'),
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
                        dataField: 'T_SIZE',
                        caption: this.$t('t_size'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'COLOR',
                        caption: this.$t('color'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'UOM',
                        caption: this.$t('uom'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'OUT_QTY',
                        caption: this.$t('out_qty'),
                        allowEditing: false,
                        summaryType: 'sum',
                        formatFloat: '0',
                      },
                      {
                        dataField: 'UNIT_PRICE',
                        caption: this.$t('unit_price'),
                        allowEditing: false,
                        formatFloat: '2',
                      },
                      {
                        dataField: 'ITEM_AMOUNT',
                        caption: this.$t('item_amount'),
                        allowEditing: false,
                        summaryType: 'sum',
                        formatFloat: '2',
                      },
                      {
                        dataField: 'TAX_AMOUNT',
                        caption: this.$t('tax_amount'),
                        allowEditing: false,
                        summaryType: 'sum',
                        formatFloat: '2',
                      },
                      {
                        dataField: 'TOTAL_AMOUNT',
                        caption: this.$t('total_amount'),
                        allowEditing: false,
                        summaryType: 'sum',
                        formatFloat: '2',
                      },
                      {
                        dataField: 'TR_CCY',
                        caption: this.$t('tr_ccy'),
                        allowEditing: false,
                      },
                      {
                        dataField: 'PLANT',
                        caption: this.$t('plan'),
                        allowEditing: false,
                      },
                    ]"
                    sel_procedure="lg_sel_sh10040_div_detail"
                    select_mode="Single"
                    :filter_paras="[
                      this.tlg_mt_div_pk,
                      this.fromDate,
                      this.toDate,
                      this.txtPO,
                      this.txtItem,
                    ]"
                    :is_allow_paste="false"
                    :max_height="limitHeight"
                    :filterRow="false"
                  />
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-card>
        <v-card
          class="py-0"
          tile
          v-resize="onResize"
          v-show="selectedTab == 'tabByAllCustomer'"
        >
          <v-row>
            <v-col md="12">
              <v-row no-gutters>
                <v-col md="12">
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

                    <v-col md="3">
                      <BaseSelect
                        :label="$t('plant')"
                        :lstData="plantList"
                        item-text="NAME"
                        item-value="CODE"
                        v-model="selectedPlant"
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('customer')"
                        v-model="txtCustomer"
                        @onPressEnter="OnSearch"
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('item')"
                        v-model="txtItem"
                        @onPressEnter="OnSearch"
                      />
                    </v-col>
                    <v-col md="1" class="d-flex justify-content-end">
                      <BaseButton
                        btn_type="icon"
                        icon_type="search"
                        :btn_text="$t('search')"
                        @onclick="OnSearch"
                      />
                      <BaseButton
                        btn_type="icon"
                        icon_type="excel"
                        :btn_text="$t('excel')"
                        @onclick="OnExportExcel(3)"
                      />
                    </v-col>
                  </v-row>
                  <v-row no-gutters>
                    <v-col md="12">
                      <DataGridView
                        ref="grdByAllCust"
                        :header="[
                          {
                            dataField: 'PARTNER_ID',
                            caption: this.$t('partner_id'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'PARTNER_NAME',
                            caption: this.$t('partner_name'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'ORDER_TYPE',
                            caption: this.$t('order_type'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'ITEM_TYPE',
                            caption: this.$t('item_type'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'ITEM_AMOUNT',
                            caption: this.$t('item_amount'),
                            allowEditing: false,
                            summaryType: 'sum',
                            formatFloat: '2',
                          },
                          {
                            dataField: 'TAX_AMOUNT',
                            caption: this.$t('tax_amount'),
                            allowEditing: false,
                            summaryType: 'sum',
                            formatFloat: '2',
                          },
                          {
                            dataField: 'TOTAL_AMOUNT',
                            caption: this.$t('total_amount'),
                            allowEditing: false,
                            summaryType: 'sum',
                            formatFloat: '2',
                          },
                          {
                            dataField: 'CCY_UNIT',
                            caption: this.$t('ccy_unit'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'PLANT',
                            caption: this.$t('plant'),
                            allowEditing: false,
                          },
                        ]"
                        sel_procedure="lg_sel_sh10040_all_cust"
                        select_mode="Single"
                        :filter_paras="[
                          this.fromDate,
                          this.toDate,
                          this.txtCustomer,
                          this.txtItem,
                          this.selectedPlant,
                        ]"
                        :is_allow_paste="false"
                        :max_height="limitHeight"
                        :filterRow="false"
                      />
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-card>
        <v-card
          class="py-0"
          tile
          v-resize="onResize"
          v-show="selectedTab == 'tabByItem'"
        >
          <v-row>
            <v-col md="12">
              <v-row no-gutters>
                <v-col md="12">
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

                    <v-col md="3">
                      <BaseSelect
                        :label="$t('plant')"
                        :lstData="plantList"
                        item-text="NAME"
                        item-value="CODE"
                        v-model="selectedPlant"
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('customer')"
                        v-model="txtCustomer"
                        @onPressEnter="OnSearch"
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseSelect
                        :label="$t('type')"
                        :lstData="typeList"
                        item-text="NAME"
                        item-value="CODE"
                        v-model="selectedType"
                      />
                    </v-col>
                    <v-col md="1" class="d-flex justify-content-end">
                      <BaseButton
                        btn_type="icon"
                        icon_type="search"
                        :btn_text="$t('search')"
                        @onclick="OnSearch"
                      />
                      <BaseButton
                        btn_type="icon"
                        icon_type="excel"
                        :btn_text="$t('excel')"
                        @onclick="OnExportExcel(4)"
                      />
                    </v-col>
                  </v-row>
                  <v-row no-gutters>
                    <v-col md="12">
                      <DataGridView
                        ref="grdByItem"
                        :header="[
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
                            dataField: 'OUT_UOM',
                            caption: this.$t('out_uom'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'OUT_QTY',
                            caption: this.$t('out_qty'),
                            allowEditing: false,
                            summaryType: 'sum',
                            formatFloat: '0',
                          },
                          {
                            dataField: 'ITEM_AMOUNT',
                            caption: this.$t('item_amount'),
                            allowEditing: false,
                            summaryType: 'sum',
                            formatFloat: '2',
                          },
                          {
                            dataField: 'TAX_AMOUNT',
                            caption: this.$t('tax_amount'),
                            allowEditing: false,
                            summaryType: 'sum',
                            formatFloat: '2',
                          },
                          {
                            dataField: 'TOTAL_AMOUNT',
                            caption: this.$t('total_amount'),
                            allowEditing: false,
                            summaryType: 'sum',
                            formatFloat: '2',
                          },
                          {
                            dataField: 'CCY_UNIT',
                            caption: this.$t('ccy_unit'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'PLANT',
                            caption: this.$t('plant'),
                            allowEditing: false,
                          },
                        ]"
                        sel_procedure="lg_sel_sh10040_item"
                        select_mode="Single"
                        :filter_paras="[
                          this.fromDate,
                          this.toDate,
                          this.txtCustomer,
                          this.selectedType,
                          this.selectedPlant,
                        ]"
                        :is_allow_paste="false"
                        :max_height="limitHeight"
                        :filterRow="false"
                      />
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <GwLoading :visible="showLoading" />
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    GwLoading: () => import("@/components/control/GwLoading")
  },
  data: () => ({
    plantList: [],
    selectedPlant: "",
    txtCustomer: "",
    tco_partner_pk: "",
    selectedTab: "",
    typeList: [],
    selectedType: "",
    fromDate: "",
    toDate: "",
    txtPO: "",
    txtItem: "",
    txtDivision: "",
    tlg_mt_div_pk: "",
    showLoading: false,
  }),
  async created() {
    this.getPlant();
    this.typeList = [
      {
        CODE: "ALL",
        NAME: this.$t("all"),
      },
      {
        CODE: "ITEM",
        NAME: this.$t("item"),
      },
      {
        CODE: "GROUP",
        NAME: this.$t("group"),
      },
    ];
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 200;
    },
  },
  watch: {},
  methods: {
    async OnExportExcel(type) {
      try {
        this.showLoading = true;
        let report_name_ext = "xlsx";
        let report_path = `report/SH/10/rpt_SH10040_${type}.xlsx`; 
        let report_name = `rpt_SH20040_${type}.${report_name_ext}`;
        let excel = [];
        let params = [];
        switch (type) {
          case 1:
            params = [
              this.tco_partner_pk,
              this.fromDate,
              this.toDate,
              this.txtPO,
              this.txtItem
            ];
            excel = [{
              sheet: 1,
              insertRows: [
                { 
                  startRow: 4, 
                  proc: "SP_RPT_SH10040_1_NOCACHE", 
                  stringColumns: [ "SLIP_NO" ],
                  sumColumns: [ "OUT_QTY", "ITEM_AMOUNT", "TAX_AMOUNT", "TOTAL_AMOUNT" ],
                  total: [
                    { 
                      column: null, 
                      isDisplay: true, 
                      type: "SUM", 
                      text: "Total: ", 
                      isMerge: true, 
                      isGrandTotal: true, 
                      font: { size: 13, bold: true }, 
                      merge:{ from: 1, to: 9 }, 
                      fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'f9ffa8' }, bgColor:{ argb:'f9ffa8' }}
                    }
                  ],
                  params: [...params]
                }
              ],
            }]
            break;
          case 2:
            const grdByDivDetailDataSource = this.getDataSourceFromGrid('grdByDivDetail');
            if(!grdByDivDetailDataSource.length) {
              return;
            }
            params = [
              this.tlg_mt_div_pk,
              this.fromDate,
              this.toDate,
              this.txtPO,
              this.txtItem
            ];
            excel = [{
              sheet: 1,
              insertRows: [
                { 
                  startRow: 4, 
                  proc: "SP_RPT_SH10040_2_NOCACHE", 
                  stringColumns: [ "SLIP_NO" ],
                  sumColumns: [ "OUT_QTY", "ITEM_AMOUNT", "TAX_AMOUNT", "TOTAL_AMOUNT" ],
                  total: [
                    { 
                      column: null, 
                      isDisplay: true, 
                      type: "SUM", 
                      text: "Total: ", 
                      isMerge: true, 
                      isGrandTotal: true, 
                      font: { size: 13, bold: true }, 
                      merge:{ from: 1, to: 9 }, 
                      fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'f9ffa8' }, bgColor:{ argb:'f9ffa8' }}
                    }
                  ],
                  params: [...params]
                }
              ],
            }]
            break;
          case 3:
            const grdByAllCustDataSource = this.getDataSourceFromGrid('grdByAllCust');
            if(!grdByAllCustDataSource.length) {
              return;
            }
            params = [
              this.fromDate,
              this.toDate,
              this.txtCustomer,
              this.txtItem,
              this.selectedPlant
            ];
            excel = [{
              sheet: 1,
              insertRows: [
                { 
                  startRow: 4, 
                  proc: "SP_RPT_SH10040_3_NOCACHE", 
                  stringColumns: [ "PARTNER_ID" ],
                  sumColumns: [ "ITEM_AMOUNT", "TAX_AMOUNT", "TOTAL_AMOUNT" ],
                  total: [
                    { 
                      column: null, 
                      isDisplay: true, 
                      type: "SUM", 
                      text: "Total: ", 
                      isMerge: true, 
                      isGrandTotal: true, 
                      font: { size: 13, bold: true }, 
                      merge:{ from: 1, to: 4 }, 
                      fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'f9ffa8' }, bgColor:{ argb:'f9ffa8' }}
                    }
                  ],
                  params: [...params]
                }
              ],
            }]
            break;
          case 4:
            params = [
              this.fromDate,
              this.toDate,
              this.txtCustomer,
              this.selectedType,
              this.selectedPlant
            ];
            excel = [{
              sheet: 1,
              insertRows: [
                { 
                  startRow: 4, 
                  proc: "SP_RPT_SH10040_4_NOCACHE", 
                  stringColumns: [ "ITEM_CODE" ],
                  sumColumns: [ "OUT_QTY", "ITEM_AMOUNT", "TAX_AMOUNT", "TOTAL_AMOUNT" ],
                  total: [
                    { 
                      column: null, 
                      isDisplay: true, 
                      type: "SUM", 
                      text: "Total: ", 
                      isMerge: true, 
                      isGrandTotal: true, 
                      font: { size: 13, bold: true }, 
                      merge:{ from: 1, to: 3 }, 
                      fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'f9ffa8' }, bgColor:{ argb:'f9ffa8' }}
                    }
                  ],
                  params: [...params]
                }
              ],
            }]
            break;
          default:
            break;
        }
        const res = await this.$axios.$get('/dso/makereport', { 
          responseType: "blob", 
          params: { 
            template: report_path, 
            excel: JSON.stringify(excel), 
            convert: report_name_ext  
          } 
        });
        if(res) {
          this._ExcelSaveAs(res, report_name);         
        } else {
          this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000 );
        }
      } catch (error) {
        this.showLoading = false;
      } finally {
        this.showLoading = false
      }
		},
    async grdByDivisionClick(e) {
      //console.log("grdByDivisionClick:", e.data);
      this.tlg_mt_div_pk = e.data.PK;
      this.$refs.grdByOneCustDetail.loadData();
    },
    async grdByOneCustClick(e) {
      this.tco_partner_pk = e.data.CUST_PK;
      this.$refs.grdByOneCustDetail.loadData();
    },
    async OnSearch() {
      if (this.selectedTab == "tabByOneCustomer") {
        this.$refs.grdByOneCust.loadData();
      } else if (this.selectedTab == "tabByDivision") {
        this.$refs.grdByDivision.loadData();
      } else if (this.selectedTab == "tabByAllCustomer") {
        this.$refs.grdByAllCust.loadData();
      } else if (this.selectedTab == "tabByItem") {
        this.$refs.grdByItem.loadData();
      }
    },
    async OnSearchDetailOneCust() {
      if (this.tco_partner_pk > 0) {
        this.$refs.grdByOneCustDetail.loadData();
      }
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
    getDataSourceFromGrid(type) {
      switch (type) {
        case 'grdByDivDetail':
          const result1 = [...this.$refs.grdByDivDetail.getDataSource()];
          return result1;
        case 'grdByAllCust':
          const result2 = [...this.$refs.grdByAllCust.getDataSource()];
          return result2
        default:
          break;
      }
    }
  },
};
</script>
