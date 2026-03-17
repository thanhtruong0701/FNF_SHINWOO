<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row dense align="center" justify="space-between" class="pa-2" no-gutters>
        <v-col md="12" class="d-flex align-center">
            <v-select :label="$t('company')" v-model="lstCompany_p" :items="itemCompany_P" item-text="PARTNER_NAME" item-value="PK" persistent-hint :disabled="isProcessing" dense hide-details class="pr-2"></v-select>
            <date-control type="months" :value="txtFromDate_P" @returnValue="txtFromDate_P = $event" :label="$t('period_from')">
            </date-control>
            <date-control type="months" :value="txtToDate_P" @returnValue="txtToDate_P = $event" :label="$t('period_to')">
            </date-control>

            <v-text-field clearable dense hide-details :label="$t('item')" v-model="txtItem_Search" />
            <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                    <v-btn icon tile :color="currentTheme" v-on="on" :disabled="isProcessing" :loading="isProcessing" @click="onSearch">
                        <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                </template>
                <span>{{ $t("search") }}</span> 
            </v-tooltip>

            <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                    <v-btn icon tile color="success" v-on="on" :disabled="isProcessing" @click="exportGrids($event)">
                        <v-icon>mdi-file-excel</v-icon>
                    </v-btn>
                </template>
                <span>{{ $t("excel") }}</span>
            </v-tooltip>
            <date-control :type="'months'" :value="txtMinDate" @returnValue="txtFromDate_P = $event" :label="$t('min_date')" :disabled="true">
            </date-control>
            <date-control :type="'months'" :value="txtMaxDate" @returnValue="txtToDate_P = $event" :label="$t('max_date')" :disabled="true">
            </date-control>
        </v-col>
    </v-row>
    <v-row no-gutters>
        <v-col md="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
                <DataGridView ref="grdData1" :max_height="heightGrid1" :header="[{
                    dataField: 'ITEM_NAME',
                    caption: this.$t('raw_mat'),
                    allowEditing: false, 
                    width: 120
                },
                {
                    caption: this.$t('e_cust'),
                    columns: [{
                            dataField: 'BEGIN_ST_QTY',
                            caption: this.$t('e_cust_beg_a'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber, 
                            width: 120
                        },
                        {
                            dataField: 'IMPORT_ST_QTY',
                            caption: this.$t('e_cust_import_b'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber, 
                            width: 120
                        },
                        
                        {
                            dataField: 'EXPORT_ST_QTY',
                            caption: this.$t('e_cust_export_c'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber, 
                            width: 120
                        },  
                        {
                            dataField: 'EXPORT_RTN_CUST_QTY',
                            caption: this.$t('e_cust_export_return_d'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber, 
                            width: 120
                        },
                        {
                            dataField: 'END_BAL',
                            caption: this.$t('e_cust_end'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber, 
                            width: 120
                        }
                    ]
                },
                {
                    caption: this.$t('erp_actual'),
                    columns: [{
                            dataField: 'BEGIN_NEED_QTY',
                            caption: this.$t('erp_actual_beg_a'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber, 
                            width: 120
                        },
                        {
                            dataField: 'IMPORT_NEED_QTY',
                            caption: this.$t('erp_actual_import_b'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber, 
                            width: 120
                        },
                        {
                            dataField: 'ADJUST_QTY',
                            caption: this.$t('adjust_qty'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber, 
                            width: 120
                        },
                        {
                            dataField: 'EXC_IN_QTY',
                            caption: this.$t('e_exchange_in_e'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber, 
                            width: 120
                        },
                        {
                            dataField: 'EXC_OUT_QTY',
                            caption: this.$t('e_exchange_out_f'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber, 
                            width: 120
                        },
                        {
                            dataField: 'EXPORT_NEED_QTY',
                            caption: this.$t('export'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber, 
                            width: 120
                        },
                        {
                            dataField: 'EXPORT_RTN_QTY',
                            caption: this.$t('e_actual_export_return_d'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber, 
                            width: 120
                        },
                        {
                            dataField: 'END_NEED_QTY',
                            caption: this.$t('erp_actual_export_f'),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber, 
                            width: 120
                        }
                    ]
                },
                {
                    dataField: 'GAP_ST_NEED_QTY',
                    caption: this.$t('ecust_vs_actual_gap'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: this.gdpFormatNumber, 
                            width: 120
                },
                {
                    dataField: 'DELI_LOSS_RATE',
                    caption: this.$t('deli_loss_rate'),
                    allowEditing: false,
                    formatFloat: 2,
                    customizeText: options => {
                        return Number.parseFloat(options.value).toFixed(2) + '%';
                    }, 
                            width: 120
                },
                {
                    dataField: 'REMARK',
                    caption: this.$t('remark'),
                    allowEditing: false, 
                            width: 120
                }
            ]" sel_procedure="LG_SEL_4070070_GRID_1" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
              this.lstCompany_p,
              this.txtFromDate_P,
              this.txtToDate_P,
              this.txtItem_Search
            ]" @is_process="isProcessing = $event" @onRowPrepared="rowPreparedGrid1" />
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters>
        <v-col md="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
                <DataGridView ref="gridData2" :max_height="heightGrid2" :header="[
              {
                dataField: 'ITEM_NAME',
                caption: this.$t('raw_mat'),
                allowEditing: false
              },
              {
                dataField: 'ACTUAL_END_QTY',
                caption: this.$t('actual_end_a'),
                allowEditing: false,
                dataType: 'number',
                formatFloat: this.gdpFormatNumber
              },
              {
                dataField: 'MAT_WH_QTY',
                caption: this.$t('mat_wh_b'),
                allowEditing: false,
                dataType: 'number',
                formatFloat: this.gdpFormatNumber
              },
              {
                dataField: 'WIP_QTY',
                caption: this.$t('wip_c'),
                allowEditing: false,
                dataType: 'number',
                formatFloat: this.gdpFormatNumber
              },

              {
                dataField: 'ACT_SEMI_PRODUCT_QTY',
                caption: this.$t('semi_product_d'),
                allowEditing: false,
                dataType: 'number',
                formatFloat: this.gdpFormatNumber
              },

              {
                dataField: 'ACT_F_G_QTY',
                caption: this.$t('f_g_e'),
                allowEditing: false,
                dataType: 'number',
                formatFloat: this.gdpFormatNumber
              },

              {
                dataField: 'STOCK_LOSS_RATE',
                caption: this.$t('stock_loss_rate'),
                allowEditing: false,                
                customizeText: options => {
                  return Number.parseFloat(options.value).toFixed(2)  + '%';
                }
              },
              {
                dataField: 'TOTAL_LOSS_RATE',
                caption: this.$t('total_loss_rate'),
                allowEditing: false,
                customizeText: options => {
                  return Number.parseFloat(options.value).toFixed(2)  + '%';
                }
              },
              {
                dataField: 'REMARK',
                caption: this.$t('remark'),
                allowEditing: false
              }
            ]" sel_procedure="LG_SEL_4070070_GRID_2" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
              this.lstCompany_p,
              this.txtFromDate_P,
              this.txtToDate_P,
              this.txtItem_Search
            ]" @is_process="isProcessing = $event" @onRowPrepared="rowPreparedGrid2" />
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters>
        <v-col md="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
                <DataGridView ref="grdData_3" :max_height="heightGrid3" :header="[
              {
                dataField: 'ITEM_NAME',
                caption: this.$t('material_item'),
                allowEditing: false,
                allowMerge: true
              },
              {
                dataField: 'ASSET_TYPE',
                caption: this.$t('asset_type'),
                allowEditing: false,
                allowMerge: true
              },
              {
                dataField: 'WH_NAME',
                caption: this.$t('location'),
                allowEditing: false
              },
              {
                dataField: 'PRO_UOM',
                caption: this.$t('product_uom'),
                allowEditing: false
              },
              {
                dataField: 'END_STOCK_QTY',
                caption: this.$t('product_stock'),
                allowEditing: false,
                dataType: 'number',
                formatFloat: this.gdpFormatNumber
              },
              {
                dataField: 'MAT_UOM',
                caption: this.$t('mat_uom'),
                allowEditing: false
              },
              {
                dataField: 'NET_CONS',
                caption: this.$t('net_consumption'),
                allowEditing: false,
                dataType: 'number',
                formatFloat: this.gdpFormatNumber
              },
              {
                dataField: 'ST_LOSS',
                caption: this.$t('st_loss'),
                allowEditing: false,
                dataType: 'number',
                formatFloat: this.gdpFormatNumber
              },

              {
                dataField: 'LOSS_RATE',
                caption: this.$t('loss_rate'),
                allowEditing: false,
                formatFloat:2,
                customizeText: options => {
                 return Number.parseFloat(options.value).toFixed(2)  + '%';
                }
              },
              {
                dataField: 'NET_LOSS',
                caption: this.$t('net_loss'),
                allowEditing: false,
                dataType: 'number',
                formatFloat: this.gdpFormatNumber
              },

              {
                dataField: 'GAP_LOSS',
                caption: this.$t('gap_loss'),
                allowEditing: false,
                dataType: 'number',
                formatFloat: this.gdpFormatNumber
              },

              {
                dataField: 'ACTUAL_LOSS_RATE',
                caption: this.$t('actual_loss_rate'),
                allowEditing: false,
                formatFloat:2,
                customizeText: options => {
                  return Number.parseFloat(options.value).toFixed(2)  + '%';
                }
              },
              {
                dataField: 'REMARK',
                caption: this.$t('remark'),
                allowEditing: false
              }
            ]" sel_procedure="LG_SEL_4070070_GRID_3" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
              this.lstCompany_p,
              this.txtFromDate_P,
              this.txtToDate_P,
              this.txtItem_Search
            ]" @is_process="isProcessing = $event" @onRowPrepared="rowPreparedGrid3" />
            </v-card>
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog" />
</v-container>
</template>

<script>
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";
import DateControl from '@/components/control/DateControl';
import DxDataGrid, {
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxSummary,
    DxTotalItem,
    DxColumn,
    DxSelection,
    DxFilterRow,
    DxHeaderFilter,
    DxFilterPanel,
    DxGroupItem,
    DxGrouping,
    DxGroupPanel,
    DxValueFormat,
    DxScrolling,
    DxExport,
    DxFormat
} from "devextreme-vue/data-grid";
import {
    exportDataGrid
} from "devextreme/excel_exporter";
import AlertDialog from "@/components/dialog/AlertDialog";
import ExcelJS from 'exceljs';
import saveAs from 'file-saver';

export default {
    layout: "default",
    middleware: "user",

    components: {
        "date-picker": DatePicker,
        "alert-dialog": AlertDialog,

        DxDataGrid,
        DxColumnChooser,
        DxPager,
        DxPaging,
        DxSummary,
        DxTotalItem,
        DxColumn,
        DxSelection,
        DxFilterRow,
        DxHeaderFilter,
        DxFilterPanel,
        DxGroupItem,
        DxGrouping,
        DxGroupPanel,
        DxValueFormat,
        DxScrolling,
        DxExport,
        exportDataGrid,
        DxFormat,
        DataGridView,
        DateControl
    },

    data: () => ({
        lstCompany_p: "",
        itemCompany_P: [],
        txtFromDate_P: "",
        txtToDate_P: "",
        txtItem_Search: "",
        dataList_grid1: [],
        dataList_grid2: [],
        dataList_grid3: [],
        dataList_grid4: [],
        gdpFormatNumber: '2',
        gdpFormatNumber2: {
            type: "###,###,###",
            precision: 1
        },
        gdpFormatNumber3: '2',
        deli_loss_rate_total: 0,
        total_erp_grid1: 0,
        total_export_need_qty_need_grid1: 0,
        txtMaxDate: '',
        txtMinDate: '',
        ClientHeightG1: 155,
        ClientHeightG2: 128,
        heightGrid3: -1,
        load_Data_Step: -1
    }),

    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        heightGrid1() {

            return this.windowHeight / 2 - 200;
        },
        heightGrid2() {
            return this.windowHeight / 2 - 200;
        },

        GridInstance1: function () {
            return this.$refs.grdData1.getDataGridViewControl()
        },

        GridInstance2: function () {
            return this.$refs.gridData2.getDataGridViewControl()
        },

        GridInstance3: function () {
            return this.$refs.grdData_3.getDataGridViewControl()
        },

        header_array() {

            var obj = [{
                    dataField: "ITEM_NAME",
                    caption: this.$t("raw_mat"),
                    allowEditing: false
                },
                {
                    caption: this.$t("e_cust"),
                    columns: [{
                            dataField: "BEGIN_ST_QTY",
                            caption: this.$t("e_cust_beg_a"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber
                        },
                        {
                            dataField: "IMPORT_ST_QTY",
                            caption: this.$t("e_cust_import_b"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber
                        },
                        {
                            dataField: "EXPORT_ST_QTY",
                            caption: this.$t("e_cust_export_c"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber
                        },
                        {
                            dataField: "EXPORT_RTN_CUST_QTY",
                            caption: this.$t("e_cust_export_return_d"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber
                        },
                        {
                            dataField: "END_BAL",
                            caption: this.$t("e_cust_end"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber
                        }
                    ]
                },
                {
                    caption: this.$t("erp_actual"),
                    columns: [{
                            dataField: "BEGIN_NEED_QTY",
                            caption: this.$t("erp_actual_beg_a"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber
                        },
                        {
                            dataField: "IMPORT_NEED_QTY",
                            caption: this.$t("erp_actual_import_b"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber
                        },
                        {
                            dataField: "EXPORT_NEED_QTY",
                            caption: this.$t("export"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber
                        },
                        {
                            dataField: "EXPORT_RTN_QTY",
                            caption: this.$t("e_actual_export_return_d"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber
                        },
                        {
                            dataField: "END_NEED_QTY",
                            caption: this.$t("erp_actual_export_f"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: this.gdpFormatNumber
                        }
                    ]
                },
                {
                    dataField: "GAP_ST_NEED_QTY",
                    caption: this.$t("ecust_vs_actual_gap"),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: this.gdpFormatNumber
                },
                {
                    dataField: "DELI_LOSS_RATE",
                    caption: this.$t("deli_loss_rate"),
                    allowEditing: false,
                    formatFloat: 2,
                    customizeText: options => {
                        return Number.parseFloat(options.value).toFixed(2) + '%';
                    }
                },
                {
                    dataField: "REMARK",
                    caption: this.$t("remark"),
                    allowEditing: false
                }
            ];
            return obj;
        }
    },
    mounted() {
        setTimeout(() => {
            this.InnitList()
        }, 500)
        setTimeout(() => {
            this.onSearch()
        }, 500)
    },

    created() {},
    watch: {
        lstCompany_p(value) {
            this.getCloseDate();
        },
        heightGrid3(value) {
            this.onSetHeightG3()
        },
        load_Data_Step(value) {
            switch (value) {
                case 0:
                    setTimeout(() => {
                        this.$refs.grdData1.loadData()
                        this.load_Data_Step = 1
                    }, 500)
                    break;
                case 1:
                    setTimeout(() => {
                        this.$refs.gridData2.loadData()
                        this.load_Data_Step = 2
                    }, 500)
                    break;
                case 2:
                    setTimeout(() => {
                        this.$refs.grdData_3.loadData()
                        this.load_Data_Step = 3
                    }, 1000)
                    break;
                case 3:
                    this.ClientHeightG1 = this.$refs.grdData1.getClientHeight()
                    this.ClientHeightG2 = this.$refs.gridData2.getClientHeight()
                    this.heightGrid3 = 0
                    break;
            }
        }

    },

    methods: {
        rowPreparedGrid1(e) {
            if (e.rowType == "data") {
                if (e.data.ITEM_NAME == "TOTAL") {
                    this.deli_loss_rate_total = e.data.DELI_LOSS_RATE;
                    this.total_erp_grid1 =
                        Number(e.data.BY_PRODUCT_QTY) + Number(e.data.EXPORT_NEED_QTY);
                    this.total_export_need_qty_need_grid1 = Number(
                        e.data.EXPORT_NEED_QTY_NEED
                    );
                    e.rowElement.style.backgroundColor = "#DCDCDC";
                    e.rowElement.classList.remove("dx-selection");
                    e.rowElement.classList.remove("dx-row-alt");
                    e.rowElement.style.fontWeight = "Bold";
                }
            }
        },

        rowPreparedGrid2(e) {
            //e.component.refresh()
            if (e.rowType == "data") {
                if (e.data.ITEM_NAME == "TOTAL") {
                    /* let v_total_b =
                       Number(e.data.SEMI_PRODUCT_QTY) +
                       Number(e.data.F_G_QTY) +
                       Number(this.total_export_need_qty_need_grid1);
                     if (Number(v_total_b) != 0) {
                       e.data.TOTAL_LOSS_RATE =
                         ((Number(e.data.GAP_ACTUTAL_QTY) + this.total_erp_grid1) /
                           Number(v_total_b)) *
                         100;
                     }*/
                    e.rowElement.style.backgroundColor = "#DCDCDC";
                    e.rowElement.classList.remove("dx-selection");
                    e.rowElement.classList.remove("dx-row-alt");
                    e.rowElement.style.fontWeight = "Bold";
                }
            }
        },

        onSelectionChanged_grid2(e) {},

        rowPreparedGrid3(e) {
            if (e.rowType == "data") {
                if (e.data.ITEM_NAME == "TOTAL" || e.data.ASSET_TYPE == "Sub TOTAL") {
                    e.rowElement.style.backgroundColor = "#DCDCDC";
                    e.rowElement.classList.remove("dx-selection");
                    e.rowElement.classList.remove("dx-row-alt");
                    e.rowElement.style.fontWeight = "Bold";
                }
            }
        },

        OnCellPreparedGrid1(e) {
            switch (e.rowType) {
                case "header":
                    e.cellElement.style.textAlign = "center";
                    break;
            }
        },

        async InnitList() {
            const promises = [this.getCompany(), this.getCloseDate()];
            await Promise.all(promises);
            this.lstCompany_p =
                this.user.TCO_COMPANY_PK === "null" ?
                this.user.TCO_COMPANY_PK :
                this.itemCompany_P[0].PK;
        },

        async getCompany() {
            const dso = {
                type: "list",
                selpro: "LG_SEL_4070060_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.itemCompany_P = result;
            } else {
                this.itemCompany_P = [];
            }
        },

        onSearch() {
            this.load_Data_Step = 0
        },
        /*async onSearch() {
          if (this.txtFromDate_P < this.txtMinDate)
                {
                    this.txtFromDate_P = this.txtMinDate
                    this.$refs.alertDialog.showAlert(
                      "error",
                      "Error",
                      'Form_date_smaller_than_Min_Date'
                    );
                }
                if (this.txtMaxDate < this.txtToDate_P) {
                    this.txtToDate_P = this.txtMaxDate
                     this.$refs.alertDialog.showAlert(
                  "error",
                  "Error",
                  'To_date_bigger_than_Max_Date'
                );
                }
          try {

          const promise = await [
             this.$refs.grdData1.loadData()
            , this.$refs.gridData2.loadData()
            , this.$refs.grdData_3.loadData()
          ]

          await Promise.all(promise)

          this.ClientHeightG1  =    this.$refs.grdData1.getClientHeight()
          this.ClientHeightG2  =    this.$refs.gridData2.getClientHeight()
          this.heightGrid3 = 0

          } catch (err) {
            console.log(err)
          }
        }, */

        async getCloseDate() {
            const dso = {
                type: "list",
                selpro: "LG_SEL_4070070_DATE",
                para: [this.lstCompany_p]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.txtFromDate_P = result[0].FROM_MONTH;
                this.txtToDate_P = result[0].TO_MONTH;
                this.txtMinDate = result[0].MIN_MONTH;
                this.txtMaxDate = result[0].MAX_MONTH;
            }
        },

        onSetHeightG3() {
            this.heightGrid3 = this.windowHeight - (this.ClientHeightG1 + this.ClientHeightG2) - 170
            // this.$refs.grdData_3.reRender()
        },

        exportGrids() {

            setTimeout(() => {

                const count_grid1 = this.$refs.grdData1.getDataSource().length
                const count_grid2 = this.$refs.gridData2.getDataSource().length
                const count_grid3 = this.$refs.grdData_3.getDataSource().length
                const excel_row = 3
                const excel_row2 = count_grid1 + excel_row + 3
                const excel_row3 = excel_row2 + count_grid2 + 2

                const context = this;
                const workbook = new ExcelJS.Workbook();
                const sheet_name = this.$t('material_consumption')
                const SeqSheet = workbook.addWorksheet(sheet_name);

                /*set condition  */

                SeqSheet.getRow(1).getCell(1).value = this.$t('company');
                SeqSheet.getRow(1).getCell(2).value = this.itemCompany_P.filter(x => x.PK == this.lstCompany_p)[0].PARTNER_NAME;
                SeqSheet.getRow(1).getCell(3).value = this.$t('period_from');
                SeqSheet.getRow(1).getCell(4).value = this.txtFromDate_P
                SeqSheet.getRow(1).getCell(5).value = this.$t('perioperiod_tod_from')
                SeqSheet.getRow(1).getCell(6).value = this.txtToDate_P
                SeqSheet.getRow(1).getCell(7).value = this.$t('item')
                SeqSheet.getRow(1).getCell(8).value = this.txtItem_Search

                for (let i = 1; i < 9; i++) {
                    SeqSheet.getRow(1).getCell(i).border = {
                        top: {
                            style: 'thin'
                        },
                        left: {
                            style: 'thin'
                        },
                        bottom: {
                            style: 'thin'
                        },
                        right: {
                            style: 'thin'
                        }
                    };
                    SeqSheet.getRow(1).getCell(i).font = {
                        bold: true
                    }
                }
                /*set condition end */

                exportDataGrid({
                        worksheet: SeqSheet,
                        component: context.GridInstance1,
                        topLeftCell: {
                            row: excel_row,
                            column: 1
                        },
                        customizeCell: function (options) {
                            setAlternatingRowsBackground(options.gridCell, options.excelCell);
                        }
                    })
                    .then(function () {
                        return exportDataGrid({
                            worksheet: SeqSheet,
                            component: context.GridInstance2,
                            topLeftCell: {
                                row: excel_row2,
                                column: 1
                            },
                            customizeCell: function (options) {
                                setAlternatingRowsBackground(options.gridCell, options.excelCell);
                            }
                        });
                    })
                    .then(function () {
                        return exportDataGrid({
                            worksheet: SeqSheet,
                            component: context.GridInstance3,
                            topLeftCell: {
                                row: excel_row3,
                                column: 1
                            },
                            customizeCell: function (options) {
                                setAlternatingRowsBackground3(options.gridCell, options.excelCell);
                            }
                        });
                    })
                    .then(function () {
                        workbook.xlsx.writeBuffer().then(function (buffer) {
                            saveAs(new Blob([buffer], {
                                type: 'application/octet-stream'
                            }), 'MultipleGrids.xlsx');
                        });
                    });

            }, 500)

        }
    }
};

function setAlternatingRowsBackground(gridCell, excelCell) {
    if (gridCell.rowType === 'header') {
        excelCell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: {
                argb: '5dbcd2'
            },
            bgColor: {
                argb: 'D3D3D3'
            }
        };
        excelCell.border = {
            top: {
                style: 'thin'
            },
            left: {
                style: 'thin'
            },
            bottom: {
                style: 'thin'
            },
            right: {
                style: 'thin'
            }
        };
    } else {
        if (gridCell.rowType === 'data') {
            if (gridCell.column.dataField != "ITEM_NAME" && gridCell.column.dataField != "REMARK" &&
                gridCell.column.dataField != "ASSET_TYPE" &&
                gridCell.column.dataField != "WH_NAME" &&
                gridCell.column.dataField != "PRO_UOM" &&
                gridCell.column.dataField != "MAT_UOM" &&
                gridCell.column.dataField != "TOTAL_LOSS_RATE" &&
                gridCell.column.dataField != "STOCK_LOSS_RATE" &&
                gridCell.column.dataField != "DELI_LOSS_RATE"
            ) {
                excelCell.value = Number(gridCell.value);
                excelCell.numFmt = '#,##0.00'
            } else {
                if (gridCell.column.dataField == "TOTAL_LOSS_RATE" || gridCell.column.dataField == "STOCK_LOSS_RATE" ||
                    gridCell.column.dataField == "DELI_LOSS_RATE"
                ) {
                    excelCell.numFmt = '0.00%'
                }

            }

            excelCell.border = {
                top: {
                    style: 'thin'
                },
                left: {
                    style: 'thin'
                },
                bottom: {
                    style: 'thin'
                },
                right: {
                    style: 'thin'
                }
            };
            if (gridCell.data.ITEM_NAME == "TOTAL" || gridCell.data.ITEM_NAME == "Sub TOTAL") {
                excelCell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: {
                        argb: 'DCDCDC'
                    },
                    bgColor: {
                        argb: 'D3D3D3'
                    },
                    border: 1
                };
            }
        }
    }
};

function setAlternatingRowsBackground3(gridCell, excelCell) {
    if (gridCell.rowType === 'header') {
        excelCell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: {
                argb: '5dbcd2'
            },
            bgColor: {
                argb: 'D3D3D3'
            }
        };
        excelCell.border = {
            top: {
                style: 'thin'
            },
            left: {
                style: 'thin'
            },
            bottom: {
                style: 'thin'
            },
            right: {
                style: 'thin'
            }
        };
    } else {
        if (gridCell.rowType === 'data') {
            if (gridCell.column.dataField != "ITEM_NAME" && gridCell.column.dataField != "REMARK" &&
                gridCell.column.dataField != "ASSET_TYPE" &&
                gridCell.column.dataField != "WH_NAME" &&
                gridCell.column.dataField != "PRO_UOM" &&
                gridCell.column.dataField != "MAT_UOM" &&
                gridCell.column.dataField != "ACTUAL_LOSS_RATE" &&
                gridCell.column.dataField != "LOSS_RATE"
            ) {
                excelCell.value = Number(gridCell.value);
                excelCell.numFmt = '#,##0.00'
            }
            /* else
             {
               if(gridCell.column.dataField == "ACTUAL_LOSS_RATE"  || gridCell.column.dataField == "LOSS_RATE"  )
               {
                excelCell.value = Number(gridCell.value);
                excelCell.numFmt = '0.00%'
               }
             }  */
            excelCell.border = {
                top: {
                    style: 'thin'
                },
                left: {
                    style: 'thin'
                },
                bottom: {
                    style: 'thin'
                },
                right: {
                    style: 'thin'
                }
            };
            if (gridCell.data.ITEM_NAME == "TOTAL" || gridCell.data.ASSET_TYPE == "Sub TOTAL") {
                excelCell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: {
                        argb: 'DCDCDC'
                    },
                    bgColor: {
                        argb: 'D3D3D3'
                    },
                    border: 1
                };
            }
        }
    }
}
</script>

<style scoped>
.clsRequestQty:deep().v-text-field__slot input {
    color: red;
}
</style>
