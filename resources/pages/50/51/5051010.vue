<template>
<v-container fluid class="px-0 pt-2" v-resize="onResize">
    <v-row align="center" justify="space-between" no-gutters>
        <v-col md="12" sm="12" lg="12" cols="12" class="d-flex align-center">
            <v-select persistent-hint hide-details dense v-model="modelSearch.P_FILTER_BY" :items="itemOrderBy" item-text="NAME" item-value="CODE" :label="$t('filter_by')" :disabled="isProcessing" class="pr-2" />
            <date-picker :label="$t('from_date')" @returnValue="modelSearch.P_DT_FR = $event" :inputValue="modelSearch.P_DT_FR" defaultType='null'></date-picker>
            <date-picker :label="$t('to_date')" @returnValue="modelSearch.P_DT_TO = $event" :inputValue="modelSearch.P_DT_TO"></date-picker>
            <base-checkbox v-if="modelSearch.P_FILTER_BY == 'invoice_date'" :label="$t('get_pay_date')" v-model="modelSearch.P_GETPAYDATE" /> &nbsp;
            <v-select persistent-hint hide-details dense v-model="modelSearch.P_COMPANY_PK" :items="itemCompany" item-text="PARTNER_NAME" item-value="PK" :label="$t('company')" :disabled="isProcessing" class="pr-2" />

						<BaseSelect item-value="PK" item-text="NAME" :label="$t('customer')" :lstData="itemCustomer" v-model="modelSearch.P_CUSTOMER_SEARCH" :text_all="$t('all')" />

            <!-- <v-select persistent-hint hide-details dense v-model="modelSearch.P_CUSTOMER_SEARCH" :items="itemCustomer" item-value="PK" item-text="NAME" :label="$t('customer')" :disabled="isProcessing" class="pr-2" /> -->

            <v-text-field persistent-hint hide-details dense clearable :label="$t('invoice_no')" v-model="modelSearch.P_INVOICE_NO" :disabled="isProcessing" class="pr-2" />
            <v-select persistent-hint hide-details dense v-model="modelSearch.P_STATUS" :items="itemStatus" item-text="NAME" item-value="CODE" :label="$t('status')" :disabled="isProcessing" class="pr-2" />
            <v-btn icon tile :color="currentTheme" @click="onSearch" :disabled="isProcessing" :loading="isProcessing">
                <v-icon>mdi-magnify</v-icon>
            </v-btn>
            <v-btn icon tile :color="currentTheme" @click="onAdd" :disabled="isProcessing || !g_flagAddNew" :loading="isProcessing">
                <v-icon>mdi-plus-thick</v-icon>
            </v-btn>
            <v-btn icon tile :color="currentTheme" @click="onDelete" :disabled="isProcessing || !g_flagDelete" :loading="isProcessing">
                <v-icon>mdi-delete</v-icon>
            </v-btn>
            <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSave" :loading="isProcessing">
                <v-icon>mdi-content-save</v-icon>
            </v-btn>

            <v-btn icon tile :color="currentTheme" @click="onExcel">
                <v-icon>mdi-file-excel</v-icon>
            </v-btn>

        </v-col>
    </v-row>
    <DataGridView ref="gridContainer" :header="this.headerGrid" :struct_obj="['PARTNER_NAME','CUST_ID','CUST_NAME', 'GD_DATE', 'CO_INVOICE_NO', 'CO_INVOICE_DATE', 'TR_AMOUNT', 'PAYMENT_DT', 'PAY_AMOUNT', 'CLAIM_AMOUNT', 'PRICE_DISCREPANCY', 'BALANCE_AMT', 'ADVANCED_AMOUNT', 
        'DUE_DT', 'STATUS', 'CLASSIFICATION', 'VIA', 'REF_PO_NO', 'DESCRIPTION', 'TLG_OUTSTAND_PAYMENT_PK', 'TLG_IE_EX_CO_INV_M_PK'
        ]" @cellDblClick="onCellDblClick" upd_procedure="LG_UPD_5051010_1" sel_procedure="LG_SEL_5051010_1" select_mode="Single" :auto_load="false" :max_height="limitHeight" :filter_paras="[
          this.modelSearch.P_DT_FR,
          this.modelSearch.P_DT_TO,
          this.modelSearch.P_COMPANY_PK,
          this.modelSearch.P_CUSTOMER_SEARCH,
          this.modelSearch.P_INVOICE_NO,
          this.modelSearch.P_STATUS,
          this.modelSearch.P_FILTER_BY,
          this.modelSearch.P_GETPAYDATE
        ]" :update_paras="[
           'PARTNER_NAME'
            ,'CUST_ID'
            ,'CUST_NAME'
            ,'GD_DATE'
            ,'CO_INVOICE_NO'
            ,'CO_INVOICE_DATE'
            ,'TR_AMOUNT'
            ,'PAYMENT_DT'
            ,'PAY_AMOUNT'
            ,'CLAIM_AMOUNT'
            ,'PRICE_DISCREPANCY'
            ,'BALANCE_AMT'
            ,'ADVANCED_AMOUNT'
            ,'DUE_DT'
            ,'STATUS'
            ,'CLASSIFICATION'
            ,'VIA'
            ,'REF_PO_NO'
            ,'DESCRIPTION'
            ,'TLG_OUTSTAND_PAYMENT_PK'
            ,'TLG_IE_EX_CO_INV_M_PK'            
        ]" @onSelectionChanged="onSelectionChangedTest" @onCellPrepared="onCellPreparedgridContainer" @onRowPrepared="onRowPreparedgridContainer" />
    <v-row cols="12">
        <v-col cols="9">
        </v-col>
        <v-col cols="2">
            <v-text-field persistent-hint hide-details dense :clearable='false' :label="$t('over_due_amt')" v-model="modelResult.OVER_DUE_AMT" :disabled="isProcessing" class="pr-2" :reverse='true' readonly />
        </v-col>
    </v-row>
    <v-row cols="12">
        <v-col cols="9">
        </v-col>
        <v-col cols="2">
            <v-text-field persistent-hint hide-details dense readonly :clearable='false' :label="$t('over_due_3m_amt')" v-model="modelResult.OVER_DUE_3M_AMT" :disabled="isProcessing" class="pr-2" :reverse='true' />
        </v-col>
    </v-row>
    <v-row cols="12">
        <v-col cols="9">
        </v-col>
        <v-col cols="2">
            <v-text-field persistent-hint hide-details dense :clearable='false' :label="$t('over_due_5m_amt')" v-model="modelResult.OVER_DUE_5M_AMT" :disabled="isProcessing" class="pr-2" :reverse='true' readonly />
        </v-col>
    </v-row>
    <v-row cols="12">
        <v-col cols="9">
        </v-col>
        <v-col cols="2">
            <v-text-field persistent-hint hide-details dense :clearable='false' :label="$t('under_due_3m_amt')" v-model="modelResult.UNDER_DUE_3M_AMT" :disabled="isProcessing" class="pr-2" :reverse='true' readonly />
        </v-col>
    </v-row>
    <v-dialog max-width="1400" v-model="dlgHistory" persistent>
        <v-card light :width="1400">
            <v-card-title class="headline primary-gradient white--text py-1 px-1">
                <span>{{ $t("outstanding_payment_history_of_invoice_no") }}</span>&nbsp;&nbsp;<span class="pl-2">{{txtInvoiceNo}}</span>
                <v-spacer></v-spacer>
                <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="dlgHistory = false" />
            </v-card-title>
            <v-card-text>
                <v-row no-gutters class="pa-2">
                    <v-spacer></v-spacer>
                    <div class="d-flex">
                        <BaseButton icon_type="add" :btn_text="$t('add')" @onclick="onAddHis" :disabled="isProcessing || !g_PflagAddNew" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onSaveHis" :loading="isProcessing" />
                        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onDeleteHis" :disabled="isProcessing || !g_PflagDelete" :loading="isProcessing" />
                    </div>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="12">
                        <DataGridView ref="gridContainerHis" :header="this.headerGrid1" :struct_obj="['PARTNER_NAME','CUST_ID','CUST_NAME', 'GD_DATE', 'CO_INVOICE_NO', 'CO_INVOICE_DATE', 'TR_AMOUNT', 'PAYMENT_DT', 'PAY_AMOUNT', 'CLAIM_AMOUNT', 'PRICE_DISCREPANCY', 'BALANCE_AMT', 'ADVANCED_AMOUNT', 
                        'DUE_DT', 'STATUS', 'CLASSIFICATION', 'VIA', 'REF_PO_NO', 'DESCRIPTION', 'TLG_OUTSTAND_PAYMENT_PK', 'TLG_IE_EX_CO_INV_M_PK'
                        ]" upd_procedure="LG_UPD_5051010_1" sel_procedure="LG_SEL_5051010_2" select_mode="Single" :auto_load="false" :max_height="limitHeight" :filter_paras="[
                          this.modelSearch.P_DT_FR,
                          this.modelSearch.P_DT_TO,
                          this.modelSearch.P_COMPANY_PK,
                          this.modelSearch.P_CUSTOMER_SEARCH,
                          this.modelSearch.P_INVOICE_NO,
                          this.modelSearch.P_STATUS,
                          this.modelSearch.P_FILTER_BY,
                          this.P_TLG_IE_EX_CO_INV_M_PK
                        ]" :update_paras="[
                          'PARTNER_NAME'
                            ,'CUST_ID'
                            ,'CUST_NAME'
                            ,'GD_DATE'
                            ,'CO_INVOICE_NO'
                            ,'CO_INVOICE_DATE'
                            ,'TR_AMOUNT'
                            ,'PAYMENT_DT'
                            ,'PAY_AMOUNT'
                            ,'CLAIM_AMOUNT'
                            ,'PRICE_DISCREPANCY'
                            ,'BALANCE_AMT'
                            ,'ADVANCED_AMOUNT'
                            ,'DUE_DT'
                            ,'STATUS'
                            ,'CLASSIFICATION'
                            ,'VIA'
                            ,'REF_PO_NO'
                            ,'DESCRIPTION'
                            ,'TLG_OUTSTAND_PAYMENT_PK'
                            ,'TLG_IE_EX_CO_INV_M_PK'            
                        ]" @onSelectionChanged="onSelectionChangedTest1" @onCellPrepared="onCellPreparedgridContainer" @onRowPrepared="onRowPreparedgridContainer" />
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </v-dialog>
</v-container>
</template>

<script>
import {
    DxTreeList,
    DxSelection,
    DxColumn
} from "devextreme-vue/tree-list";
import DatePicker from "@/components/control/DatePicker";
import DeleteDialog from "@/components/dialog/DeleteDialog";
import DataGridView from "@/components/control/DataGridView";
import DateControl from "@/components/control/DateControl";
import DxTextBox from 'devextreme-vue/text-box';

import {
    exportDataGrid
} from "devextreme/excel_exporter";
import saveAs from "file-saver";
import ExcelJS from "exceljs"

export default {
    layout: "default",
    middleware: "user",
    components: {
        DxTreeList,
        DxSelection,
        DxColumn,
        DeleteDialog,
        "date-picker": DatePicker,
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
        DataGridView,
        "date-control": DateControl,
        DxTextBox
    },

    data: () => ({
        headerGrid: [],
        headerGrid1: [],
        itemCompany: [],
        modelResult: {
            OVER_DUE_AMT: 0,
            OVER_DUE_3M_AMT: 0,
            OVER_DUE_5M_AMT: 0,
            UNDER_DUE_3M_AMT: 0
        },
        selectedRowKeys: null,
        modelSearch: {
            P_DT_FR: "",
            P_DT_TO: "",
            P_COMPANY_PK: "",
            P_CUSTOMER_SEARCH: "",
            P_INVOICE_NO: "",
            P_STATUS: "",
            P_FILTER_BY: "invoice_date",
            P_GETPAYDATE: 'Y'
        },
        selectedRowsData: [],
        dialog: false,
        currentSelectedRowKeys: [],
        g_flagAddNew: false,
        g_flagDelete: false,
        itemCustomer: [],
        dlgHistory: false,
        txtInvoiceNo: "invoice No",
        P_TLG_IE_EX_CO_INV_M_PK: 0,
        g_PflagAddNew: false,
        g_PflagDelete: false,
    }),

    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },

        itemStatus() {
            return [{
                    CODE: '',
                    NAME: ''
                },
                {
                    CODE: 'over_due',
                    NAME: this.$t('overdue')
                },
                {
                    CODE: 'outstanding',
                    NAME: this.$t('outstanding')
                },
                {
                    CODE: 'paid',
                    NAME: this.$t('paid')
                },
            ];
        },

        itemOrderBy() {
            return [{
                    CODE: 'invoice_date',
                    NAME: this.$t('invoice_date')
                },
                {
                    CODE: 'payment_date',
                    NAME: this.$t('payment_date')
                },
            ];
        },

        limitHeight() {
            if (this.windowHeight > 965) {
                return this.windowHeight * 0.84 - (54 * 4);
            } else {
                return this.windowHeight * 0.8 - (54 * 4);
            }
        }
    },

    created() {
        this.modelSearch.P_COMPANY_PK = this.user.TCO_COMPANY_PK;
    },

    mounted() {
        this.InnitList()
        this.onSetHeader()
        this.getCustomerList();
    },

    watch: {
        dlgHistory(val) {
            if (val == false && this.txtInvoiceNo != "") {
                // this.modelSearch.P_INVOICE_NO = this.txtInvoiceNo;
                this.txtInvoiceNo = '';
                this.P_TLG_IE_EX_CO_INV_M_PK = 0;
                this.onSearch();
            }
        }
    },

    methods: {

        // onSelectionChangedTest(data){
        // console.log(data.selectedRowsData);
        //   },

        async onExcel() {
            try {
                let url_path = "/report/rpt5051010/rpt5051010_v01";
                let param = [{
                    P_DT_FR: this.modelSearch.P_DT_FR,
                    P_DT_TO: this.modelSearch.P_DT_TO,
                    P_COMPANY_PK: this.modelSearch.P_COMPANY_PK,
                    P_CUSTOMER_SEARCH: this.modelSearch.P_CUSTOMER_SEARCH,
                    P_INVOICE_NO: this.modelSearch.P_INVOICE_NO,
                    P_STATUS: this.modelSearch.P_STATUS,
                    P_FILTER_BY: this.modelSearch.P_FILTER_BY
                }];
                let file_nm = "rpt5051010_v01" + "_" + this.user.USER_ID + ".xlsx";
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });

                if (result) {
                    this._ExcelSaveAs(result, file_nm);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }

            } catch (e) {
                this.processingDialog = false;
                this.showNotification("danger", e.message, "", 4000);
            }
        },

        onSetHeader() {
            let headerobj = [{
                    dataField: "PARTNER_NAME",
                    caption: this.$t("company"),
                    allowEditing: false
                },
                // {
                //   dataField: "CUST_NAME",
                //   caption: this.$t("customer"),          
                //   allowEditing: false
                // },
                {
                    caption: "Customer",
                    columns: [{
                            dataField: "CUST_ID",
                            caption: this.$t("customer_id"),
                            allowEditing: false,
                            dataType: 'string'
                        },
                        {
                            dataField: "CUST_NAME",
                            caption: this.$t("customer_name"),
                            allowEditing: false,
                            dataType: 'string'
                        }
                    ]
                }
                // {
                //   dataField: "GD_DATE",
                //   caption: this.$t("ex_factory_date"),          
                //   allowEditing: false,
                //   dataType:"date"
                // },      
                , {
                    caption: "INVOICE",
                    columns: [{
                            dataField: "CO_INVOICE_NO",
                            caption: this.$t("no."),
                            allowEditing: false,
                            dataType: 'string'
                        },
                        {
                            dataField: "CO_INVOICE_DATE",
                            caption: this.$t("date"),
                            allowEditing: false,
                            dataType: "date",
                        },
                        {
                            dataField: "TR_AMOUNT",
                            caption: this.$t("amount"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: '2',
                            summaryType:  'sum'
                        }
                    ]
                }, {
                    caption: this.$t("payment"),
                    columns: [{
                            dataField: "PAYMENT_DT",
                            caption: this.$t("date"),
                            allowEditing: true,
                            dataType: "date"
                        },
                        {
                            dataField: "PAY_AMOUNT",
                            caption: this.$t("pay_amount"),
                            allowEditing: true,
                            formatFloat: 2,
                            summaryType: 'sum',
                            dataType: "number"
                        },
                        {
                            dataField: "CLAIM_AMOUNT",
                            caption: this.$t("claim"),
                            allowEditing: true,
                            formatFloat: 2,
                            summaryType: 'sum',
                            dataType: "number"
                        },
                        {
                            dataField: "PRICE_DISCREPANCY",
                            caption: this.$t("price_discrepancy"),
                            allowEditing: true,
                            formatFloat: 2,
                            summaryType: 'sum',
                            dataType: 'number'
                        },
                        {
                            dataField: "BALANCE_AMT",
                            caption: this.$t("balance"),
                            allowEditing: false,
                            formatFloat: 2,
                            summaryType: 'sum',
                            dataType: "number"
                        },
                        {
                            dataField: "ADVANCED_AMOUNT",
                            caption: this.$t("advanced_payemnt"),
                            allowEditing: true,
                            formatFloat: 2,
                            dataType: "number",
                            summaryType: 'sum'
                        }
                    ]
                },
                {
                    dataField: "DUE_DT",
                    caption: this.$t("due_date"),
                    allowEditing: false,
                    dataType: "date"
                },
                {
                    dataField: "STATUS",
                    caption: this.$t("status"),
                    allowEditing: false
                },
                {
                    dataField: "CLASSIFICATION",
                    caption: this.$t("classification"),
                    allowEditing: false,
                    dataType: 'string'
                },
                {
                    dataField: "VIA",
                    caption: this.$t("via"),
                    allowEditing: false,
                    dataType: 'string'
                },
                {
                    dataField: "REF_PO_NO",
                    caption: this.$t("po no"),
                    allowEditing: false
                },
                {
                    dataField: "DESCRIPTION",
                    caption: this.$t("remarks"),
                    allowEditing: true,
                    dataType: 'string'
                }

            ];
            let headerobj1 = [{
                    dataField: "PARTNER_NAME",
                    caption: this.$t("company"),
                    allowEditing: false
                },
                // {
                //   dataField: "CUST_NAME",
                //   caption: this.$t("customer"),          
                //   allowEditing: false
                // },
                {
                    caption: "Customer",
                    columns: [{
                            dataField: "CUST_ID",
                            caption: this.$t("customer_id"),
                            allowEditing: false,
                            dataType: 'string'
                        },
                        {
                            dataField: "CUST_NAME",
                            caption: this.$t("customer_name"),
                            allowEditing: false,
                            dataType: 'string'
                        }
                    ]
                }
                // {
                //   dataField: "GD_DATE",
                //   caption: this.$t("ex_factory_date"),          
                //   allowEditing: false,
                //   dataType:"date"
                // },      
                , {
                    caption: "INVOICE",
                    columns: [{
                            dataField: "CO_INVOICE_NO",
                            caption: this.$t("no."),
                            allowEditing: false,
                            dataType: 'string'
                        },
                        {
                            dataField: "CO_INVOICE_DATE",
                            caption: this.$t("date"),
                            allowEditing: false,
                            dataType: "date",
                        },
                        {
                            dataField: "TR_AMOUNT",
                            caption: this.$t("amount"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: '2',
                            summaryType:  'max'
                        }
                    ]
                }, {
                    caption: this.$t("payment"),
                    columns: [{
                            dataField: "PAYMENT_DT",
                            caption: this.$t("date"),
                            allowEditing: true,
                            dataType: "date"
                        },
                        {
                            dataField: "PAY_AMOUNT",
                            caption: this.$t("pay_amount"),
                            allowEditing: true,
                            formatFloat: 2,
                            summaryType: 'sum',
                            dataType: "number"
                        },
                        {
                            dataField: "CLAIM_AMOUNT",
                            caption: this.$t("claim"),
                            allowEditing: true,
                            formatFloat: 2,
                            summaryType: 'sum',
                            dataType: "number"
                        },
                        {
                            dataField: "PRICE_DISCREPANCY",
                            caption: this.$t("price_discrepancy"),
                            allowEditing: true,
                            formatFloat: 2,
                            summaryType: 'sum',
                            dataType: 'number'
                        },
                        {
                            dataField: "BALANCE_AMT",
                            caption: this.$t("balance"),
                            allowEditing: false,
                            formatFloat: 2,
                            summaryType: 'max',
                            dataType: "number"
                        },
                        {
                            dataField: "ADVANCED_AMOUNT",
                            caption: this.$t("advanced_payemnt"),
                            allowEditing: true,
                            formatFloat: 2,
                            dataType: "number",
                            summaryType: 'sum'
                        }
                    ]
                },
                {
                    dataField: "DUE_DT",
                    caption: this.$t("due_date"),
                    allowEditing: false,
                    dataType: "date"
                },
                {
                    dataField: "STATUS",
                    caption: this.$t("status"),
                    allowEditing: false
                },
                {
                    dataField: "CLASSIFICATION",
                    caption: this.$t("classification"),
                    allowEditing: false,
                    dataType: 'string'
                },
                {
                    dataField: "VIA",
                    caption: this.$t("via"),
                    allowEditing: false,
                    dataType: 'string'
                },
                {
                    dataField: "REF_PO_NO",
                    caption: this.$t("po no"),
                    allowEditing: false
                },
                {
                    dataField: "DESCRIPTION",
                    caption: this.$t("remarks"),
                    allowEditing: true,
                    dataType: 'string'
                }

            ];
            this.headerGrid = headerobj;
            
            this.headerGrid1 = headerobj1;

        },

        async onSearch() {
            try {
                const load_data = await this.$refs.gridContainer.loadData();
                const load_total = await this.onCallProcess('LG_PRO_5051010', [this.modelSearch.P_DT_FR, this.modelSearch.P_DT_TO, this.modelSearch.P_COMPANY_PK,
                    this.modelSearch.P_CUSTOMER_SEARCH, this.modelSearch.P_INVOICE_NO, this.modelSearch.P_STATUS, this.modelSearch.P_FILTER_BY
                ])
                if (load_total.length > 0) {

                    this.modelResult.OVER_DUE_AMT = this._formatNumber(load_total[0].OVER_DUE_AMT, 2)
                    this.modelResult.OVER_DUE_3M_AMT = this._formatNumber(load_total[0].OVER_DUE_3M_AMT, 2)
                    this.modelResult.OVER_DUE_5M_AMT = this._formatNumber(load_total[0].OVER_DUE_5M_AMT, 2)
                    this.modelResult.UNDER_DUE_3M_AMT = this._formatNumber(load_total[0].UNDER_DUE_3M_AMT, 2)

                }
            } catch (err) {
                console.log(err)
            }

        },

        async InnitList() {
            const promises = [
                this.itemCompany = await this.getDataList('LG_GET_5051010_COMPANY')
            ];
        },

        onDelete() {
            const vSelectedRow = this.selectedRowsData[0];

            if (vSelectedRow) {
                vSelectedRow._rowstatus = 'd';
            }

        },
        //*****************************add new************************
        onAdd() {
            var v_today = new Date();
            var dd = String(v_today.getDate()).padStart(2, '0');
            var mm = String(v_today.getMonth() + 1).padStart(2, '0'); //January is 0!
            var yyyy = v_today.getFullYear();

            var v_currentDate = yyyy + mm + dd;

            for (let i = 0; i < this.selectedRowsData.length; i++) {
                let v_Obj = this.selectedRowsData[i];
                this.$refs.gridContainer.addRowStruct({
                    PARTNER_NAME: v_Obj.PARTNER_NAME,
                    CUST_ID: v_Obj.CUST_ID,
                    CUST_NAME: v_Obj.CUST_NAME,
                    CO_INVOICE_NO: v_Obj.CO_INVOICE_NO,
                    CO_INVOICE_DATE: v_Obj.CO_INVOICE_DATE,
                    TR_AMOUNT: v_Obj.TR_AMOUNT,
                    PAYMENT_DT: v_currentDate,
                    PAY_AMOUNT: 0,
                    CLAIM_AMOUNT: 0,
                    PRICE_DISCREPANCY: v_Obj.PRICE_DISCREPANCY,
                    BALANCE_AMT: v_Obj.BALANCE_AMT,
                    ADVANCED_AMOUNT: v_Obj.ADVANCED_AMOUNT,
                    DUE_DT: v_Obj.DUE_DT,
                    STATUS: v_Obj.STATUS,
                    CLASSIFICATION: v_Obj.CLASSIFICATION,
                    VIA: v_Obj.VIA,
                    REF_PO_NO: v_Obj.REF_PO_NO,
                    DESCRIPTION: v_Obj.DESCRIPTION,
                    TLG_OUTSTAND_PAYMENT_PK: "",
                    TLG_IE_EX_CO_INV_M_PK: v_Obj.TLG_IE_EX_CO_INV_M_PK
                });

            }

        },

        ///***********************************************************
        async onSave() {
            try {
                const save_data = await this.$refs.gridContainer.saveData();
                const load_total = await this.onCallProcess('LG_PRO_5051010',
                    [this.modelSearch.P_DT_FR, this.modelSearch.P_DT_TO, this.modelSearch.P_COMPANY_PK, this.modelSearch.P_CUSTOMER_SEARCH, this.modelSearch.P_INVOICE_NO, this.modelSearch.P_STATUS, this.modelSearch.P_FILTER_BY])
                if (load_total.length > 0) {
                    this.modelResult.OVER_DUE_AMT = load_total[0].OVER_DUE_AMT
                    this.modelResult.OVER_DUE_3M_AMT = load_total[0].OVER_DUE_3M_AMT
                    this.modelResult.OVER_DUE_5M_AMT = load_total[0].OVER_DUE_5M_AMT
                    this.modelResult.UNDER_DUE_3M_AMT = load_total[0].UNDER_DUE_3M_AMT
                }
            } catch (err) {
                console.log(err)
            }

        },
        async getDataList(p_procedure, p_param = []) {
            let dso = {};

            if (p_param.length == 0) {
                dso = {
                    type: "list",
                    selpro: p_procedure
                };
            } else {
                dso = {
                    type: "list",
                    selpro: p_procedure,
                    para: p_param
                };
            }

            let result = await this._dsoCall(dso, "select", false);

            if (result) {
                return result;
            } else {
                return [];
            }
        }, //save

        async onCallProcess(p_procedure, p_param = []) {

            let dso = {};

            if (p_param.length == 0) {
                dso = {
                    type: "process",
                    updpro: p_procedure
                };
            } else {
                dso = {
                    type: "process",
                    updpro: p_procedure,
                    para: p_param
                };
            }

            let result = await this._dsoCall(dso, "process", false);

            if (result) {
                return result;
            } else {
                return [];
            }
        }, //onCallProcess

        onSelectionChangedTest(e) {
            this.selectedRowsData = e.selectedRowsData;
            this.currentSelectedRowKeys = e.currentSelectedRowKeys;
            const vItem = this.selectedRowsData[0];
            const vDataSource = this.$refs.gridContainer.getDataSource();
            this.g_flagAddNew = false;
            this.g_flagDelete = false;
            if (vItem) {
                //nut Delete
                if (vItem.TLG_OUTSTAND_PAYMENT_PK > 0) {
                    this.g_flagDelete = true;
                }
                const vItems = vDataSource.filter(x => x.TLG_IE_EX_CO_INV_M_PK == vItem.TLG_IE_EX_CO_INV_M_PK);
                let vBalance = 0;

                if (vItems) {
                    for (var i = 0; i < vItems.length; i++) {
                        const item = vItems[i];
                        vBalance += item.BALANCE_AMT ? parseFloat(item.BALANCE_AMT) : 0;
                    }
                    if (vBalance > 0) {
                        this.g_flagAddNew = true;
                    }
                }

            }

        }, // onSelectionChangedTest

        onCellPreparedgridContainer(e) {
            if (e.rowType == 'data') {
                if (e.column.dataField == 'PAYMENT_DT' ||
                    e.column.dataField == 'PAY_AMOUNT' ||
                    e.column.dataField == 'CLAIM_AMOUNT' ||
                    e.column.dataField == 'PRICE_DISCREPANCY' ||
                    e.column.dataField == 'ADVANCED_AMOUNT' ||
                    e.column.dataField == 'DESCRIPTION'
                ) {
                    e.cellElement.style.backgroundColor = "#c6e0b4";
                }
            }
        },
        //A/R = 00
        async getCustomerList() {
            let l_Type = '00';
            let l_User_YN = 'Y';
            let l_Trans = 'ALL';
            const dso_cust_list = {
                type: 'list',
                selpro: 'LG_SEL_5051010_PARTNER_LST',
                para: ['', '', l_Type, l_User_YN, l_Trans, this.user.TCO_COMPANY_PK]
            }
            this.itemCustomer = await this._dsoCall(dso_cust_list, 'select', false)
            if (this.itemCustomer.length > 0) {
                this.modelSearch.P_CUSTOMER_SEARCH = this.itemCustomer[0].PK;
            };
        },
        onRowPreparedgridContainer(e) {

        },
        onCellDblClick(row) {
            if (row != undefined) {
                this.txtInvoiceNo = row.data.CO_INVOICE_NO;
                this.P_TLG_IE_EX_CO_INV_M_PK = row.data.TLG_IE_EX_CO_INV_M_PK;
                this.dlgHistory = true;
                setTimeout(() => {
                    this.$refs.gridContainerHis.loadData();
                }, 1000);
            }
        },
        onAddHis() {
            var v_today = new Date();
            var dd = String(v_today.getDate()).padStart(2, '0');
            var mm = String(v_today.getMonth() + 1).padStart(2, '0'); //January is 0!
            var yyyy = v_today.getFullYear();

            var v_currentDate = yyyy + mm + dd;

            for (let i = 0; i < this.selectedRowsData.length; i++) {
                let v_Obj = this.selectedRowsData[i];
                this.$refs.gridContainerHis.addRowStruct({
                    PARTNER_NAME: v_Obj.PARTNER_NAME,
                    CUST_ID: v_Obj.CUST_ID,
                    CUST_NAME: v_Obj.CUST_NAME,
                    CO_INVOICE_NO: v_Obj.CO_INVOICE_NO,
                    CO_INVOICE_DATE: v_Obj.CO_INVOICE_DATE,
                    TR_AMOUNT: v_Obj.TR_AMOUNT,
                    PAYMENT_DT: v_currentDate,
                    PAY_AMOUNT: v_Obj.BALANCE_AMT,
                    CLAIM_AMOUNT: 0,
                    PRICE_DISCREPANCY: v_Obj.PRICE_DISCREPANCY,
                    BALANCE_AMT: 0,
                    ADVANCED_AMOUNT: v_Obj.ADVANCED_AMOUNT,
                    DUE_DT: v_Obj.DUE_DT,
                    STATUS: v_Obj.STATUS,
                    CLASSIFICATION: v_Obj.CLASSIFICATION,
                    VIA: v_Obj.VIA,
                    REF_PO_NO: v_Obj.REF_PO_NO,
                    DESCRIPTION: v_Obj.DESCRIPTION,
                    TLG_OUTSTAND_PAYMENT_PK: "",
                    TLG_IE_EX_CO_INV_M_PK: this.P_TLG_IE_EX_CO_INV_M_PK
                });

            }
            this.selectedRowsData = null;

        },
        onSelectionChangedTest1(e) {
            this.selectedRowsData = e.selectedRowsData;
            this.currentSelectedRowKeys = e.currentSelectedRowKeys;
            const vItem = this.selectedRowsData[0];
            const vDataSource = this.$refs.gridContainerHis.getDataSource();
            this.g_PflagAddNew = false;
            this.g_PflagDelete = false;
            if (vItem) {
                //nut Delete
                if (vItem.TLG_OUTSTAND_PAYMENT_PK > 0) {
                    this.g_PflagDelete = true;
                }
                const vItems = vDataSource.filter(x => x.TLG_IE_EX_CO_INV_M_PK == vItem.TLG_IE_EX_CO_INV_M_PK);
                let vBalance = 0;

                if (vItems) {
                    for (var i = 0; i < vItems.length; i++) {
                        const item = vItems[i];
                        vBalance += item.BALANCE_AMT ? parseFloat(item.BALANCE_AMT) : 0;
                    }
                    if (vBalance > 0) {
                        this.g_PflagAddNew = true;
                    }
                }

            }

        },
        async onSaveHis() {
            try {
                const save_data = await this.$refs.gridContainerHis.saveData();
            } catch (err) {
                console.log(err)
            }

        },
        onDeleteHis() {
            const vSelectedRow = this.selectedRowsData[0];

            if (vSelectedRow) {
                vSelectedRow._rowstatus = 'd';
            }

        },

    }
};
</script>
