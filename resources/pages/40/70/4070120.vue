<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class=" pl-2 pt-2">
        <v-col v-show="showLeft" :cols="leftCols" class="pa-1">
            <v-row no-gutters class="pb-2">
                <v-col cols="12">
                    <v-card>
                        <v-row no-gutters class="pl-3 pb-3">
                            <v-col cols="4" class="pl-1 ">
                                <BaseDatePicker outlined v-model="from_date" :label="$t('from_date')" start month></BaseDatePicker>
                            </v-col>
                            <v-col cols="4" class="pl-1">
                                <BaseDatePicker outlined v-model="to_date" :label="$t('to_date')" default month></BaseDatePicker>
                            </v-col>
                            <v-col cols="4" class="pl-5">
                                <div class="d-flex justify-end">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch('MST')" :disabled="isProcessing" />
                                </div>
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-3 pr-3 pb-3">
                            <v-col cols="12">
                                <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-value="PK" item-text="TEXT" @change="onChangeCompany" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-3 pr-3 pb-3">
                            <v-col cols="12">
                                <BaseSelect outlined :label="$t('factory')" v-model="lstFactory" :lstData="factoryList" item-value="PK" item-text="FACTORY_NAME" />
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row>
                <DataGridView ref="grdDataLeft" :max_height="limitHeight" :header="[
                            {
                                dataField: 'CLOSE_MONTH',
                                caption: this.$t('close_month'), 
                                allowEditing: false
                            },
                            {
                                dataField: 'STATUS',
                                caption: this.$t('status'),
                                allowEditing: false
                            },
                            {
                                dataField: 'CHARGER_NAME',
                                caption: this.$t('charge'), 
                                allowEditing: false,
                            },
                            {
                                dataField: 'CRT_DT',
                                caption: this.$t('close_dt'),
                                allowEditing: false,
                                dataType: 'date',
                                format: this.curLang.DATE_FORMAT,
                            }
                        ]" sel_procedure="LG_SEL_4070120_SEARCH_NOCACHE" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
                            this.selectedCompany,this.lstFactory, this.from_date, this.to_date 
                        ]" @cellClickData="onCellClickGridLeft" @is_process="isProcessing = $event" />
            </v-row>
        </v-col>
        <v-col :cols="12 - leftCols" class="pl-5">
            <v-card class="pa-0">
                <v-row no-gutters class="pb-2">
                    <v-col cols="12">
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="1" class="pl-3">
                                <div class="d-flex justify-start">
                                    <BaseButton :icon_type="btnIconType" :disabled="isProcessing" btn_type='icon' @onclick="toggleLeft" />
                                </div>
                            </v-col>
                            <v-col cols="11" class="pl-3">
                                <div class="d-flex justify-end">
                                    <BaseButton icon_type="process" :btn_text="$t('load')" :disabled="isProcessing" @onclick="onClickButton('btnLoad')" />
                                    <BaseButton icon_type="release" :btn_text="$t('release')" :disabled="  isProcessing" @onclick="onClickButton('btnRelease')" />
                                    <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled=" isProcessing" @onclick="onClickButton('btnConfirm')" />
                                    <BaseButton icon_type="cancel" :btn_text="$t('unconfirm')" :disabled=" isProcessing" @onclick="onClickButton('btnUnConfirm')" />
                                    <BaseButton icon_type="confirm" :btn_text="$t('end_wip')" :disabled="isProcessing" @onclick="onClickButton('btnEndWip')" />
                                </div>
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="4" class="pl-3">
                                <BaseSelect outlined :label="$t('company')" v-model="mstData.TCO_COMPANY_PK" :lstData="companyList" item-value="PK" item-text="TEXT" />
                            </v-col>
                            <v-col cols="2" class="pl-3">
                                <BaseDatePicker outlined :label="$t('close_month')" v-model="mstData.CLOSE_MONTH" month default></BaseDatePicker>
                            </v-col>
                            <v-col cols="3" class="pl-3">
                                <BaseSelect outlined :label="$t('factory')" v-model="mstData.TLG_PR_FACTORY_PK" :lstData="factoryList" item-value="PK" item-text="FACTORY_NAME" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="4" class="pl-3">
                                <BaseInput outlined :label="$t('charge')" v-model="mstData.CHARGER_NAME" readonly />
                            </v-col>
                            <v-col cols="2" class="pl-3">
                                <BaseDatePicker outlined v-model="mstData.CLOSE_DATE" :label="$t('close_date')" default></BaseDatePicker>
                            </v-col>
                            <v-col cols="3" class="pl-3">
                                <BaseSelect outlined v-model="mstData.PROCESS_TYPE" :lstData="processTypeList" item-value="CODE" item-text="NAME" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="12">
                                <BaseTabs @tabchanged="On_change_Tab" ref="tabs">
                                    <BaseTab :name="$t('good_delivery')">
                                        <v-row no-gutters class="pl-5 pb-2">
                                            <v-col cols="4" class="pl-3">
                                                <BaseInput outlined :label="$t('customer')" v-model="txtCustomer" />
                                            </v-col>
                                            <v-col cols="4" class="pl-3">
                                                <BaseInput outlined :label="$t('item')" v-model="txtItem" />
                                            </v-col>
                                            <v-col cols="4" class="pl-5">
                                                <div class="d-flex justify-end">
                                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch('GD')" :disabled="isProcessing" />
                                                </div>
                                            </v-col>
                                        </v-row>
                                        <DataGridView ref="grdGoodDelivery" :header="GrdGoodDelivery" sel_procedure="LG_SEL_4070120_GD_NOCACHE" select_mode="Single" @is_process="isProcessing = $event" :filter_paras="[
                                                          this.tab_control, 
                                                          this.l_master_pk,  
                                                          this.txtItem,
                                                          this.txtCustomer,
                                                      ]" :filterRow="true" :is_allow_paste="false" :max_height="limitHeight" />
                                    </BaseTab>
                                    <BaseTab :name="$t('packing_material')">
                                        <v-row no-gutters class="pl-5 pb-2">
                                            <v-col cols="8" class="pl-3">
                                                <BaseInput outlined :label="$t('item')" v-model="txtItem_PM" />
                                            </v-col>
                                            <v-col cols="4" class="pl-5">
                                                <div class="d-flex justify-end">
                                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch('PM')" :disabled="isProcessing" />
                                                </div>
                                            </v-col>
                                        </v-row>
                                        <DataGridView ref="grdPackingMaterial1" :header="GrdPackingMaterial1" sel_procedure="LG_SEL_4070120_PM_01_NOCACHE" upd_procedure="AC_UPD_4070120_PM_01" select_mode="Single" @is_process="isProcessing = $event" :filter_paras="[
                                                          this.tab_control, //tab 0
                                                          this.l_master_pk, 
                                                          this.txtItem_PM,
                                                      ]" :filterRow="true" :is_allow_paste="false" :max_height="limitHeight  - 250" @setDataSource="onAfterLoadPM1" />
                                        <DataGridView ref="grdPackingMaterial2" :header="GrdPackingMaterial2" sel_procedure="LG_SEL_4070120_PM_02_NOCACHE" select_mode="Single" @is_process="isProcessing = $event" :filter_paras="[
                                                this.tab_control, //tab 0
                                                this.l_master_pk, 
                                                this.txtItem_PM,
                                            ]" :filterRow="true" :is_allow_paste="false" :max_height="limitHeight - 280" />
                                    </BaseTab>
                                    <BaseTab :name="$t('cons_loading')">
                                        <v-row no-gutters class="pl-5 pb-2">
                                            <v-col cols="3" class="pl-3">
                                                <BaseInput outlined :label="$t('product')" v-model="txtProd_Bom" />
                                            </v-col>
                                            <v-col cols="3" class="pl-3">
                                                <BaseInput outlined :label="$t('material')" v-model="txtMat_Bom" />
                                            </v-col>
                                            <v-col cols="3" class="pl-3">
                                                <BaseInput outlined :label="$t('customer')" v-model="txtCus_Bom" />
                                            </v-col>
                                            <v-col cols="3" class="pl-5">
                                                <div class="d-flex justify-end">
                                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch('BOM')" :disabled="isProcessing" />
                                                </div>
                                            </v-col>
                                        </v-row>
                                        <DataGridView ref="grdConsLoading" :header="GrdConsLoading" sel_procedure="LG_SEL_4070120_BOM_NOCACHE" select_mode="Single" @is_process="isProcessing = $event" :filter_paras="[
                                                          this.tab_control, //tab 0
                                                          this.l_master_pk, 
                                                          this.txtProd_Bom,
                                                          this.txtMat_Bom,
                                                          this.txtCus_Bom,
                                                      ]" :filterRow="true" :is_allow_paste="false" :max_height="limitHeight" />
                                    </BaseTab>
                                    <BaseTab :name="$t('stock_sub')">
                                        <v-row no-gutters class="pl-5 pb-2">
                                            <v-col cols="3" class="pl-3"></v-col>
                                            <v-col cols="3" class="pl-3">
                                                <BaseInput outlined :label="$t('product')" v-model="txtProd_SM" />
                                            </v-col>
                                            <v-col cols="3" class="pl-3">
                                                <BaseInput outlined :label="$t('material')" v-model="txtMat_SM" />
                                            </v-col>
                                            <v-col cols="3" class="pl-5">
                                                <div class="d-flex justify-end">
                                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch('SM')" :disabled="isProcessing" />
                                                </div>
                                            </v-col>
                                        </v-row>
                                        <DataGridView ref="grdStockSub" :header="GrdStockSub" sel_procedure="LG_SEL_4070120_SUB_NOCACHE" select_mode="Single" @is_process="isProcessing = $event" :filter_paras="[
                                                          this.tab_control, //tab 0
                                                          this.l_master_pk, 
                                                          this.txtProd_SM,
                                                          this.txtMat_SM,
                                                      ]" :filterRow="true" :is_allow_paste="false" :max_height="limitHeight" />
                                    </BaseTab>
                                </BaseTabs>
                            </v-col>
                        </v-row>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="confirmMaster"></confirm-dialog>
    <v-dialog v-model="dialog_end_wip" max-width="1500">
        <v-card outlined tile v-resize="onResize">
            <v-card-title class="headline primary-gradient white--text py-2">{{ $t("end_wip") }}
                <v-spacer></v-spacer>
                <v-icon dark @click="dialog_end_wip = false">mdi-close-thick</v-icon>
            </v-card-title>
            <v-container fluid class="pt-0">
                <v-row align="center" justify="space-between" no-gutters class="pt-2">
                    <v-col cols="12" class="d-flex align-center">
                        <v-tabs center-active background-color="#BDBDBD" color="black" active-class="clsTabs" height="30px" v-model="idTab_ENDWIP">
                            <v-tab key="0">{{ $t("input_end") }}</v-tab>
                            <v-tabs-items v-model="idTab_ENDWIP">
                                <v-tab-item key="0">
                                    <v-row no-gutters>
                                        <v-col cols="12" class="clsLeft pa-2">
                                            <v-card class="pa-2 py-0" tile>
                                                <v-row align="center" justify="space-between" no-gutters>
                                                    <v-col md="12" sm="12" class="d-flex align-center">
                                                        <BaseDatePicker outlined v-model="modelINPUTWIP.P_MONTH" :label="$t('month')" default></BaseDatePicker>
                                                        <BaseSelect outlined v-model="modelINPUTWIP.P_TCO_COMPANY_PK" :label="$t('company')" :lstData="companyList_P" item-value="PK" item-text="TEXT" />
                                                        <BaseSelect outlined v-model="modelINPUTWIP.P_TLG_PR_FACTORY_PK" :label="$t('factory')" :lstData="itemFactoryINPUTEND" item-value="PK" item-text="FACTORY_NAME" />
                                                        <BaseSelect outlined v-model="modelINPUTWIP.P_TLG_PB_WORK_PROCESS_PK" :label="$t('process')" :lstData="itemWorkProcess2" item-value="PK" item-text="WP_NAME" />
                                                        <BaseSelect outlined v-model="modelINPUTWIP.P_TLG_IN_WAREHOUSE_PK" :label="$t('warehouse')" :lstData="itemWarehouse" item-value="CODE" item-text="WH_NAME" :text_all="$t('all')" />
                                                        <BaseInput outlined v-model="modelINPUTWIP.P_MAT_ITEM" :label="$t('item')" @keyPressEnter="onSearchINPUTWIP()" />
                                                        <div class="d-flex justify-end">
                                                            <BaseButton icon_type="process" :btn_text="$t('load')" @onclick="onClickButton('btnLoadInputEnd')" />
                                                            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('btnSaveInputEnd')" />
                                                        </div>
                                                    </v-col>
                                                </v-row>
                                            </v-card>
                                            <DataGridView ref="grdInputEnd" :max_height="heigthInputEnd" :header="[
                            {
                              dataField: 'TLG_PB_WORK_PROCESS_PK',
                              caption: this.$t('process'),
                              allowEditing: true,
                              lookup: {
                                dataSource: this.itemWorkProcess,
                                displayExpr: 'WP_NAME',
                                valueExpr: 'PK'
                              }
                            },
                            {
                              dataField: 'ITEM_CODE',
                              caption: this.$t('item_code'),
                              allowEditing: false
                            },
                            {
                              dataField: 'ITEM_NAME',
                              caption: this.$t('item_name'),
                              allowEditing: false
                            },
                            {
                              dataField: 'WH_NAME',
                              caption: this.$t('warehouse'),
                              allowEditing: false
                            },
                            {
                              dataField: 'BEGIN_QTY',
                              caption: this.$t('begin_qty'),
                              allowEditing: false,
                              summaryType: 'sum',
                              formatFloat: 5
                            },
                            {
                              dataField: 'IN_QTY',
                              caption: this.$t('in_qty'),
                              allowEditing: false,
                              summaryType: 'sum',
                              formatFloat: 5
                            },
                            {
                              dataField: 'INPUT_END_QTY',
                              caption: this.$t('input_end_qty'),
                              allowEditing: false,
                              summaryType: 'sum',
                              formatFloat: 5
                            },
                            {
                              dataField: 'OUT_QTY',
                              caption: this.$t('out_qty'),
                              allowEditing: true,
                              summaryType: 'sum',
                              formatFloat: 5
                            }
                          ]" sel_procedure="LG_SEL_4070080_INPUT_WIP_NOCACHE" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
                            this.modelINPUTWIP.P_MONTH,
                            this.modelINPUTWIP.P_TCO_COMPANY_PK,
                            this.modelINPUTWIP.P_TLG_PB_WORK_PROCESS_PK,
                            this.modelINPUTWIP.P_MAT_ITEM,
                            this.modelINPUTWIP.P_TLG_IN_WAREHOUSE_PK,
                            this.modelINPUTWIP.P_FACTORY_PK
                          ]" upd_procedure="LG_UPD_4070080_INPUT_WIP_NOCACHE" :update_paras="[
                            'PK',
                            'TLG_PB_WORK_PROCESS_PK',
                            'ITEM_CODE',
                            'ITEM_NAME',
                            'BEGIN_QTY',
                            'WI_IN_QTY',
                            'PRO_QTY',
                            'END_QTY',
                            'INPUT_END_QTY',
                            'TCO_COMPANY_PK',
                            'CLOSE_MONTH',
                            'TLG_PR_FACTORY_PK'
                          ]" @is_process="isProcessing = $event" />
                                        </v-col>
                                    </v-row>
                                </v-tab-item>
                            </v-tabs-items>
                        </v-tabs>
                    </v-col>
                </v-row>
            </v-container>
        </v-card>
    </v-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import AccountDialog from "@/components/dialog/AccountDialog";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        ConfirmDialog,
        AlertDialog,
        AccountDialog
    },
    /*############### data ##########################*/
    data: () =>
        ({
            //Grid left
            selectedCompany: "",
            companyList: [],
            bizPlaceList: [],
            lstBizPlace: "",
            from_date: "",
            to_date: "",
            factoryList: [],
            lstFactory: "",
            //processTypeList : [],

            //Grid right master
            companyList1: [],
            mstData: {},
            mstParas: [],
            ccyList: [],

            multiSelectMode: false,
            action: '',
            parentCodeModify: null,
            objListModify: null,

            leftCols: 3,
            showLeft: true,
            btnIconType: "skip_prev",
            tab_control: 0,
            //tab good delivery
            l_master_pk: "",
            txtItem: "",
            txtCustomer: "",
            // tab packing meterial
            txtItem_PM: "",
            //tab consumption loading
            txtProd_Bom: "",
            txtMat_Bom: "",
            txtCus_Bom: "",

            l_old_month: "",
            txtConfirmType: "",
            dialog_end_wip: false,
            modelINPUTWIP: {
                P_MONTH: "",
                P_TCO_COMPANY_PK: "",
                P_TLG_PB_WORK_PROCESS_PK: "",
                P_MAT_ITEM: "",
                P_TLG_IN_WAREHOUSE_PK: "",
                P_FACTORY_PK: "",
                P_PERIOD_YN: "Y"
            },
            companyList_P: [],
            itemFactoryINPUTEND: [],
            itemWarehouse: [],
            itemWorkProcess: [],
            itemWorkProcess2: [],
            idTab_ENDWIP: "0",
            //tab stock sub 
            txtProd_SM: "",
            txtMat_SM: "",
            isPopYN: false,
        }),
    /*############### created #######################*/
    async created() {
        this.selectedCompany =
            this.user.TCO_COMPANY_PK > 0 ?
            this.user.TCO_COMPANY_PK :
            this.companyList[0].PK;

        this.getCompanyList();
        this.getFactory(this.user.TCO_COMPANY_PK);
        this.getBizPlace();

        this.initPara();
        this.initMasterData();

        //TYPE
        const self = this;

        const commoncode = await this._getCommonCode2(
            [
                "ACAB0110", // ccyList
            ],
            ""
        );
        //this.ccyList                = commoncode[3];
        //this.repayCurrencyList      = commoncode[3];
        this.ccyList = commoncode[3];
        this.itemWorkProcess2 = [...await this._getDataList("LG_SEL_4070080_WORK_PROCESS")];
        this.itemWorkProcess = [...await this._getDataList("LG_SEL_4070080_WORK_PROCESS")];
        this.itemWarehouse = [...await this._getDataList("LG_SEL_4070080_INPUT_WIP_WH")];
        /*this.itemWorkProcess2 = await this.getDataList(
            "LG_SEL_4070080_WORK_PROCESS"
        );

        this.itemWorkProcess = await this.getDataList(
            "LG_SEL_4070080_WORK_PROCESS"
        );

        this.itemWarehouse = await this.getDataList(
            "LG_SEL_4070080_INPUT_WIP_WH"
        );
        this.itemWarehouse.push(
            {
            PK : '',
            WH_NAME : 'ALL'
            }
        ); */
    },
    /*############### watch ######################*/
    watch: {
        async "mstData.TCO_COMPANY_PK"(val) {
            //this.getBizPlace();
        },
        async "modelINPUTWIP.P_TCO_COMPANY_PK"(val) {
            this.getFactoryINPUTEND(val);
        },
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 380;
        },
        heigthInputEnd() {
            return this.windowHeight - 520;
        },
        limitHeight_MST() {
            return this.windowHeight - 550
        },
        GrdHeader_MST() {
            return [{
                    dataField: "LOAN_SEQ",
                    caption: this.$t("seq"),
                    width: "100"
                },
                {
                    dataField: "LOAN_NO",
                    caption: this.$t("ref_no"),
                    width: "100"
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("trans_date"),
                    width: "100"
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    width: "100"
                },
                {
                    dataField: "LOAN_AMT",
                    caption: this.$t("amount"),
                    dataType: 'number',
                    summaryType: 'sum',
                    formatFloat: 2,
                },
                {
                    dataField: "TR_RATE",
                    caption: this.$t("ex_rate"),
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: "LOAN_BOOKAMT",
                    caption: this.$t("book_amt"),
                    dataType: 'number',
                    summaryType: 'sum',
                    formatFloat: 2,
                },
                {
                    dataField: "DATE_FROM",
                    caption: this.$t("from_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "DATE_TO",
                    caption: this.$t("maturity_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "DAY_OF_LOAN",
                    caption: this.$t("days_of_loan"),
                },
            ]
        },
        processTypeList() {
            return [{
                    CODE: "1",
                    NAME: "By Stock"
                },
                {
                    CODE: "2",
                    NAME: "By BOM"
                }
            ];
        },
        GrdGoodDelivery() {
            return [{
                    dataField: "WH_ID",
                    caption: this.$t("wh_name"),
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                },
                {
                    dataField: "PRO_UOM",
                    caption: this.$t("uom"),
                },
                {
                    dataField: "PARTNER_ID",
                    caption: this.$t("customer"),
                },
                {
                    dataField: "PRO_QTY",
                    caption: this.$t("pro_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "GD_QTY",
                    caption: this.$t("gd_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
            ]
        },
        GrdPackingMaterial1() {
            return [{
                    dataField: "WH_NAME",
                    caption: this.$t("wh_name"),
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                },
                {
                    dataField: "MAT_UOM",
                    caption: this.$t("mat_sp_uom"),
                },
                {
                    dataField: "BEGIN_QTY",
                    caption: this.$t("begin_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "LINE_IN_QTY",
                    caption: this.$t("line_in"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "GAP_QTY",
                    caption: this.$t("gap_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "LOSS_RATE",
                    caption: this.$t("loss_rate(%)"),
                    dataType: 'number',
                    float: 2
                },
                {
                    dataField: "GD_QTY",
                    caption: this.$t("used_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "END_QTY",
                    caption: this.$t("mat_sp_line_end"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "END_QTY_MAT_INPUT",
                    caption: this.$t("end_qty_input"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
            ]
        },
        GrdPackingMaterial2() {
            return [{
                    dataField: "WH_NAME",
                    caption: this.$t("wh_name"),
                },
                {
                    dataField: "LOC_NAME",
                    caption: this.$t("location"),
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                },
                {
                    dataField: "MAT_UOM",
                    caption: this.$t("uom"),
                },
                {
                    dataField: "ST_MAT_CONS_QTY",
                    caption: this.$t("st_cons"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },

            ]
        },
        GrdConsLoading() {
            return [{
                    dataField: "WP_NAME",
                    caption: this.$t("work_process"),
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("customer"),
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("prod_item"),
                },
                {
                    dataField: "PRO_QTY",
                    caption: this.$t("product_qty"),
                    summaryType: 'sum',
                },
                {
                    dataField: "GD_QTY",
                    caption: this.$t("good_delivery"),
                    summaryType: 'sum',
                },
                {
                    dataField: "MAT_ITEM_CODE",
                    caption: this.$t("input_item_cd"),
                },
                {
                    dataField: "MAT_ITEM_NAME",
                    caption: this.$t("input_item_nm"),
                },
                {
                    dataField: "MAT_UOM",
                    caption: this.$t("uom"),
                },
                {
                    dataField: "MAT_CONS_QTY",
                    caption: this.$t("cons_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "ST_CONS_QTY",
                    caption: this.$t("st_cons_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "GAP_QTY",
                    caption: this.$t("gap_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "PRO_QTY_RAW",
                    caption: this.$t("mat_for_pro_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "LOC_NAME",
                    caption: this.$t("loc_wh"),
                },
            ]
        },
        GrdStockSub() {
            return [{
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                },
                {
                    dataField: "WH_NAME",
                    caption: this.$t("wh_id"),
                },
                {
                    dataField: "BEGIN_STOCK_QTY",
                    caption: this.$t("begin_stock_qty"),
                    summaryType: 'sum',
                },
                {
                    dataField: "IN_STOCK_QTY",
                    caption: this.$t("in_stock_qty"),
                    summaryType: 'sum',
                },
                {
                    dataField: "OUT_STOCK_QTY",
                    caption: this.$t("out_stock_qty"),
                    summaryType: 'sum',
                },
                {
                    dataField: "END_STOCK_QTY",
                    caption: this.$t("end_stock_qty"),
                    summaryType: 'sum',
                },
                {
                    dataField: "MAT_ITEM_NAME",
                    caption: this.$t("mat_item_code"),
                },
                {
                    dataField: "MAT_ITEM_CODE",
                    caption: this.$t("mat_item_nm"),
                },
                {
                    dataField: "MAT_UOM",
                    caption: this.$t("mat_uom"),
                },
                {
                    dataField: "MAT_WH_NAME",
                    caption: this.$t("mat_wh_nm"),
                },
                {
                    dataField: "BEGIN_RAW_QTY",
                    summaryType: 'sum',
                    dataType: 'number',
                    float: 0
                },
                {
                    dataField: "IN_RAW_QTY",
                    caption: this.$t("in_raw_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "OUT_RAW_QTY",
                    caption: this.$t("out_raw_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "END_RAW_QTY",
                    caption: this.$t("end_raw_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "AR_RAW_QTY",
                    caption: this.$t("ar_raw_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                    
                },
                {
                    dataField: "MAT_CONS_QTY",
                    caption: this.$t("mat_cons_qty"),
                    dataType: 'number',
                    summaryType: 'sum',
                    float: 0
                },
                {
                    dataField: "LOC_NAME",
                    caption: this.$t("location"),
                },
            ]
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        //this.mstData.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK; 
    },
    /*############### methods #######################*/
    methods: {
        toggleLeft() {
            this.showLeft = this.showLeft ? false : true;
            this.leftCols = !this.showLeft ? 0 : 3;
            this.btnIconType = !this.showLeft ? "skip_next" : "skip_prev";
        },
        async onSearch(obj) {
            switch (obj) {
                case 'MST':
                    this.$refs.grdDataLeft.loadData();
                    break;
                case 'GD':
                    this.$refs.grdGoodDelivery.loadData();
                    break;
                case 'PM':
                    this.$refs.grdPackingMaterial1.loadData();
                    break;
                case 'BOM':
                    this.$refs.grdConsLoading.loadData();
                    break;
                case 'SM':
                    this.$refs.grdStockSub.loadData();
                    break;
            }
        },
        async onAfterLoadPM1() {
            await this.$refs.grdPackingMaterial2.loadData();
        },
        async onSearchINPUTWIP() {
            this.$refs.grdInputEnd.loadData();
        },

        async onClickButton(obj) {
            switch (obj) {
                case 'btnLoad':
                    this.mstData.CHARGER_PK = this.user.PK;
                    this.mstData.CHARGER_NAME = this.user.USER_NAME;
                    const dso1 = {
                        type: "process",
                        updpro: "LG_PRO_4070120_LOAD",
                        para: [this.mstData.CLOSE_MONTH, this.mstData.TCO_COMPANY_PK, this.mstData.TLG_PR_FACTORY_PK, this.mstData.CHARGER_PK, this.mstData.CHARGER_NAME, this.mstData.PROCESS_TYPE]
                    };
                    const result = await this._dsoCall(dso1, "process", false);
                    if (result) {
                        this.showNotification(
                            "success",
                            this.$t("sucess"),
                            "",
                            5000
                        );
                        this.onSearch('MST');
                    }
                    break;
                case 'btnRelease':
                    if (this.l_master_pk != "") {
                        this.action = "Release";
                        this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_realse_data ?"));
                    }
                    break;
                case 'btnConfirm':
                    if (this.l_master_pk != "") {
                        this.action = "Confirm";
                        this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_confirm_data ?"));
                    }
                    break;
                case 'btnUnConfirm':
                    if (this.l_master_pk != "") {
                        this.action = "UnConfirm";
                        this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_unconfirm_data ?"));
                    }
                    break;
                case 'btnEndWip':
                    this.dialog_end_wip = true;
                    break;
                case 'btnLoadInputEnd':
                    let load_process_end = this.onCallProcess("LG_PRO_4070080_INPUT_WIP", [
                        this.modelINPUTWIP.P_TLG_PB_WORK_PROCESS_PK,
                        this.modelINPUTWIP.P_MAT_ITEM,
                        this.modelINPUTWIP.P_TLG_IN_WAREHOUSE_PK,
                        this.modelINPUTWIP.P_TCO_COMPANY_PK,
                        this.modelINPUTWIP.P_MONTH,
                        this.modelINPUTWIP.P_FACTORY_PK
                    ]);
                    if (load_process_end) {
                        this.$refs.grdInputEnd.loadData();
                    }
                    break;
                case 'btnSaveInputEnd':
                    this.$refs.grdWIPEND.saveData();
                    break;

            }
        },
        async confirmMaster() {
            if (this.action == "Release") {
                const dso1 = {
                    type: "process",
                    updpro: "LG_PRO_4070120_RELEASE",
                    para: [this.l_master_pk]
                };
                const result1 = await this._dsoCall(dso1, "process", false);
                if (result1) {
                    this.showNotification(
                        "success",
                        this.$t('done'),
                        "",
                        5000
                    );
                    await this.$refs.grdGoodDelivery.Clear();
                    await this.$refs.grdPackingMaterial1.Clear();
                    await this.$refs.grdPackingMaterial2.Clear();
                    await this.$refs.grdConsLoading.Clear();
                    await this.$refs.grdStockSub.Clear();
                    this.onSearch('MST');
                } else {
                    this.showNotification(
                        "success",
                        this.$t("this_month_already_confirmed!can_not_release_data"),
                        "",
                        5000
                    );
                }
            } else if (this.action == "Confirm") {
                this.txtConfirmType = 'CONFIRM';
                const dso2 = {
                    type: "process",
                    updpro: "LG_PRO_4070120_01",
                    para: [this.txtConfirmType, this.l_master_pk, this.mstData.CLOSE_MONTH, this.mstData.TCO_COMPANY_PK, this.mstData.TLG_PR_FACTORY_PK]
                };
                const result2 = await this._dsoCall(dso2, "process", false);
                if (result2) {
                    if (result2[0].STATUS == '2') {
                        this.showNotification(
                            "",
                            this.$t("this_month_already_transfer_to_accouting_department!can_not_confirm_data_again"),
                            "",
                            5000
                        );
                    } else if (result2[0].STATUS == '3') {
                        this.showNotification(
                            "",
                            this.$t("please_input_cost_center_or_account_enough!"),
                            "",
                            5000
                        );
                    } else {
                        this.showNotification(
                            "",
                            this.$t("confirm_successful!"),
                            "",
                            5000
                        );
                    }
                }
                this.onSearch('MST');
            } else if (this.action == "UnConfirm") {
                this.txtConfirmType = "UNCONFIRM"
                const dso2 = {
                    type: "process",
                    updpro: "LG_PRO_4070120_01",
                    para: [this.txtConfirmType, this.l_master_pk, this.mstData.CLOSE_MONTH, this.mstData.TCO_COMPANY_PK, this.mstData.TLG_PR_FACTORY_PK]
                };
                const result2 = await this._dsoCall(dso2, "process", false);
                if (result2[0].STATUS == '2') {
                    this.showNotification(
                        "",
                        this.$t("this_month_already_transfer_to_accouting_department!can_not_confirm_data_again"),
                        "",
                        5000
                    );
                } else if (result2[0].STATUS == '3') {
                    this.showNotification(
                        "",
                        this.$t("please_input_cost_center_or_account_enough!"),
                        "",
                        5000
                    );
                } else {
                    this.showNotification(
                        "",
                        this.$t("confirm_successful!"),
                        "",
                        5000
                    );
                }
                this.onSearch('MST');
            }
        },
        async onCellClickGridLeft(item) {
            await this.searchMaster(item.PK);
            this.l_master_pk = item.PK;
            //this.$refs.grdDataMst.loadData();
        },
        async searchMaster(p_mst_pk) {
            const dso = {
                type: "control",
                selpro: "LG_SEL_4070120_MASTER_NOCACHE",
                para: [p_mst_pk],
            };
            let row = await this._dsoCall(dso, "select", false);
            if (row) {
                this.mstData = {
                    ...row
                };

            }
        },
        async getFactory(company_pk) {
            const dso = {
                type: "list",
                selpro: "LG_SEL_4070080_FACTORY",
                para: [company_pk]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.factoryList = result;
                this.lstFactory = this.factoryList[0].PK;
            } else {
                this.lstFactory = [];
            }
        },
        async onChangeCompany() {
            // this.bizPlaceList = [];
            // const dso_bizplace_list = {
            //     type: 'list',
            //     selpro: 'SYS_SEL_BIZ_PLACE_v2',
            //     para: [this.selectedCompany, this.user.PK]
            // }
            // this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false, 'acntStyle')
            // if (this.bizPlaceList.length > 0) {
            //     this.lstBizPlace = this.bizPlaceList[0].PK;
            // }
        },
        async getFactoryINPUTEND(val) {
            this.itemFactoryINPUTEND = [];
            const dso_FactoryINPUTEND_list = {
                type: 'list',
                selpro: 'LG_SEL_4070080_FACTORY',
                para: [val]
            }
            this.itemFactoryINPUTEND = await this._dsoCall(dso_FactoryINPUTEND_list, 'select', false, 'acntStyle')
            if (this.itemFactoryINPUTEND.length > 0) {
                this.modelINPUTWIP.P_TLG_PR_FACTORY_PK = this.itemFactoryINPUTEND[0].PK;
            }
        },
        async getBizPlace() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v2',
                para: [this.user.TCO_COMPANY_PK, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false, 'acntStyle')
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY_BY_USER",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.companyList = result;
                this.companyList_P = result;
                this.modelINPUTWIP.P_TCO_COMPANY_PK = this.companyList_P[0].PK;
            } else {
                this.companyList = [];
                this.companyList_P = [];
            }
        },
        On_change_Tab(val) {
            this.tab_control = this.$refs.tabs.getActiveTabIndex();
        },
        //Master
        initMasterData() {
            this.mstData = {
                _rowstatus: "i",
                PK: "",
                TCO_COMPANY_PK: this.selectedCompany,
                CLOSE_MONTH: "",
                CHARGER_PK: this.user.PK,
                CHARGER_NAME: this.user.USER_NAME,
                STATUS: "",
                STATUS_NM: "",
                CRT_DT: "",
                PROCESS_TYPE: "",
                TCO_COMPANY_PK: this.selectedCompany,
                TLG_PR_FACTORY_PK: this.lstFactory
            };
        },
        initPara() {
            this.mstParas = [
                "_rowstatus",
                "PK",
                "TCO_COMPANY_PK",
                // "TCO_BUSPLACE_PK",
                "CLOSE_MONTH",
                "CHARGER_PK",
                "EMP_ID",
                "CHARGER_NAME",
                "STATUS",
                "CRT_DT",
                "PROCESS_TYPE",
            ];
        },
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
