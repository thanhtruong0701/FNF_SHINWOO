<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class=" pl-2 pt-2">
        <v-col cols="4">
            <v-row no-gutters class="pb-2">
                <v-col cols="12">
                    <v-card>
                        <v-row no-gutters class="pl-3 pr-3 pt-3 pb-3">
                            <v-col cols="8">
                                <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-value="PK" item-text="TEXT" />
                            </v-col>
                            <v-col cols="4" class="pl-3 pr-3">
                                <BaseInput :label="$t('seq')" v-model="txtSeq" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-3 pt-3 pr-3 pb-3">
                            <v-col cols="4" class="pl-1 ">
                                <BaseDatePicker v-model="from_month" :label="$t('from_month')" month start></BaseDatePicker>
                            </v-col>
                            <v-col cols="4" class="pl-4 ">
                                <BaseDatePicker v-model="to_month" :label="$t('to_month')" month default></BaseDatePicker>
                            </v-col>
                            <v-col cols="3" class="pl-5">
                                <div class="d-flex justify-end">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="getLeftData()" :disabled="isProcessing" />
                                </div>
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row>
                <DataGridView ref="grdMstLeft" :max_height="this.windowHeight - 250" :header="[
                            {
                                dataField: 'STD_YM',
                                caption: this.$t('month'),
                                allowEditing: false,
                                dataType:'month'
                            },
                            {
                                dataField: 'PK',
                                caption: this.$t('seq'),
                                allowEditing: false
                            },
                            {
                                dataField: 'PLC_CD',
                                caption: this.$t('biz_center'),
                                allowEditing: false
                            }
                        ]" sel_procedure="AC_SEL_6085120_SEARCH_NOCACHE" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
                            this.sel_Company,
                            this.txtSeq,
                            this.from_month,
                            this.to_month,
                            this.lstBizCenter,
                            this.lstBizPlace
                        ]" @cellClickData="onCellClickGridLeft" @is_process="isProcessing = $event" />
            </v-row>
        </v-col>
        <v-col cols="8" class="pl-5">
            <v-card class="pa-0">
                <v-row no-gutters class="pb-2">
                    <v-col cols="12">
                        <v-row dense>
                            <v-col cols="12" align="right">
                                <div class="d-flex justify-end">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearch')" :disabled="isProcessing" />
                                    <BaseButton icon_type="process" :btn_text="$t('process')" @onclick="onClickButton('btnProcess')" :disabled="isProcessing||isDisabledProcess" />
                                    <BaseButton icon_type="release" :btn_text="$t('release')" @onclick="onClickButton('btnRemove')" :disabled="isProcessing||isDisabledRemove" />
                                    <BaseButton icon_type="confirm" :btn_text="$t('make_slip')" @onclick="onClickButton('btnMakeSlip')" :disabled="isProcessing||isDisabledMakeSlip" />
                                    <BaseButton icon_type="cancel" :btn_text="$t('cancel_slip')" @onclick="onClickButton('btnCancelSlip')" :disabled="isProcessing||isDisabledCancelSlip" />
                                    <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClickButton('btnPrint')" :disabled="isProcessing" />
                                </div>
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="2" class="pl-1 ">
                                <BaseDatePicker :label="$t('month')" v-model="dt_month" month default></BaseDatePicker>
                            </v-col>
                            <v-col cols="2" class="pl-3">
                                <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="2" class="pl-3">
                                <BaseSelect :label="$t('biz_center')" v-model="lstBizCenter" :lstData="bizCenterList" item-text="NAME" item-value="PK" />
                            </v-col>
                            <v-col cols="1" class="pl-3">
                                <BaseInput :label="$t('seq')" v-model="txtSeqRight" readonly />
                            </v-col>
                            <v-col cols="1" class="pl-3">
                                {{txtStatus}}
                            </v-col>
                            <v-col cols="2">
                                <TimeCounter v-if="dt_timer" />
                            </v-col>
                            <v-col cols="2">
                                <span class="font-weight-600 font-weight-bold font-italic blue--gray--text"> {{ lbl_NextStep }} </span>
                            </v-col>
                        </v-row>
                    </v-col>
                </v-row>
                <v-row class="pl-5 pr-5">
                    <DataGridView ref="grdData" :max_height="this.windowHeight - 550" :header="[
                                    {
                                    dataField: 'PL',
                                    caption: this.$t('pl'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'ITEM_CODE',
                                    caption: this.$t('item_code'),
                                    allowEditing: false,
                                },
                                {
                                    dataField: 'PROD_QTY',
                                    caption: this.$t('prod_qty'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'MAT_AMT',
                                    caption: this.$t('material_cost'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'COST_AMT',
                                    caption: this.$t('generial'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'MANUFACTURE_COST',
                                    caption: this.$t('manufacturing_cost'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'UNIT_COST',
                                    caption: this.$t('unit_cost'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'CONSUMPTION_QTY', 
                                    caption: this.$t('cons_cost'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'CONSUMPTION_AMT', 
                                    caption: this.$t('cons_amt'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'RAW_MAT_AMT', 
                                    caption: this.$t('raw_mat_amt'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'TOTAL_GENERAL_COST', 
                                    caption: this.$t('total_general_cost'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                }
                            ]" sel_procedure="AC_SEL_6085120_1" :filter_paras="[
                                this.sel_Company,
                                this.dt_month,
                                this.lstBizCenter,
                                this.txtSeqRight
                            ]" select_mode="MultipleHideBox" :auto_load="false" @setDataSource="afterSearch" @is_process="isProcessing = $event" @cellClick="onCellClick" />
                </v-row>
                <v-row class="pl-5 pt-5 pr-5">
                    <DataGridView ref="grdMat" :max_height="this.windowHeight- 820" :header="[
                                {
                                    dataField: 'ITEM_CODE',
                                    caption: this.$t('prod_item'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'PROD_QTY',
                                    caption: this.$t('prod_qty'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'MANUFACTURE_COST',
                                    caption: this.$t('mfc_cost'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'MAT_NAME',
                                    caption: this.$t('mat_name'),
                                    allowEditing: false,
                                },
                                {
                                    dataField: 'CONS_QTY',
                                    caption: this.$t('qty'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'MAT_PRICE',
                                    caption: this.$t('uprice'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'CONS_AMT', 
                                    caption: this.$t('amt'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'UNIT_COST', 
                                    caption: this.$t('unit_cost'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'MFC_COST_RATIO', 
                                    caption: this.$t('mfc_cost_ratio'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                }
                            ]" sel_procedure="AC_SEL_6085120_MAT" :filter_paras="[
                                this.grdData_PK,
                                this.dt_month
                            ]" select_mode="MultipleHideBox" :auto_load="false" @is_process="isProcessing = $event" />
                </v-row>
                <v-row class="pl-5 pt-5 pr-5">
                    <DataGridView ref="grdCost" :max_height="this.windowHeight- 720" :header="[
                                {
                                    dataField: 'ITEM_CODE',
                                    caption: this.$t('prod_item'),
                                    allowEditing: false,
                                    allowMerge: true
                                },
                                {
                                    dataField: 'PROD_QTY',
                                    caption: this.$t('prod_qty'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'MANUFACTURE_COST',
                                    caption: this.$t('mfc_cost'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'COST_TYPE',
                                    caption: this.$t('cost_type'),
                                    allowEditing: false,
                                },
                                {
                                    dataField: 'COMPONENT_TYPE',
                                    caption: this.$t('component_type'),
                                    allowEditing: false,
                                },
                                {
                                    dataField: 'PL',
                                    caption: this.$t('pl'),
                                    allowEditing: false,
                                },
                                {
                                    dataField: 'IN_AMT', 
                                    caption: this.$t('cost_amt'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'UNIT_COST', 
                                    caption: this.$t('unit_cost'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'MFC_RATIO', 
                                    caption: this.$t('mfc_cost_ratio'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType: 'sum',
                                },
                                {
                                    dataField: 'NULL', 
                                    caption: this.$t(''),
                                    allowEditing: false,
                                }
                            ]" sel_procedure="AC_SEL_6085120_COST" :filter_paras="[
                                this.sel_Company,
                                this.grdData_PK,
                                this.dt_month
                            ]" select_mode="MultipleHideBox" :auto_load="false" @is_process="isProcessing = $event" />
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="confirmMaster"></confirm-dialog>
    <GwLoading :visible="dt_timer" />
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from '@/components/control/DatePicker';
import DateControl from '@/components/control/DateControl';
import NumberControl from '@/components/control/NumberControl.vue';
import moment from "moment";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        ConfirmDialog,
        AlertDialog,
        DatePicker,
        DateControl,
        NumberControl,
        GwLoading: () => import("@/components/control/GwLoading.vue"),
    },
    /*############### data ##########################*/
    data: () =>
        ({
            //Grid left
            sel_Company: "",
            cbo_Company: [],
            txtSeq: "",
            from_month: "",
            to_month: "",
            dt_month: "",
            bizCenterList: [],
            lstBizCenter: "",
            txtSeqRight: "",

            bizPlaceList: [],
            lstBizPlace: "",

            //Grid right master
            mstData: {},
            //mstParas:[],
            //grid 
            grdData_PK: null,
            isDisabledProcess: false,
            isDisabledMakeSlip: false,
            isDisabledCancelSlip: false,
            isDisabledRemove: false,

            dt_timer: false,
            lbl_NextStep: "",

            sel_BizPlace: '',
            sel_BizPlacePro: '',
            txtStatus: " "
        }),
    /*############### created #######################*/
    async created() {
        this.getListCodes();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                this.getBizPlace();
            }
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async getListCodes() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
            } else {
                this.cbo_Company = [];
            }
            const dso_bizcenter_list = {
                type: 'list',
                selpro: 'AC_SEL_BIZ_BY_COMPANY',
                para: [this.sel_Company]
            }
            this.bizCenterList = await this._dsoCall(dso_bizcenter_list, 'select', false)
            // if(this.bizCenterList.length > 0)
            // {
            //     this.lstBizCenter = this.bizCenterList[0].PK;
            // }

        },
        async getLeftData() {
            this.$refs.grdMstLeft.loadData();
        },
        onRowPrepared(e) {
            if (e.rowType == "data") {
                e.rowElement.style.backgroundColor = e.data.COLOR_CD;
            } else if (e.rowType == "header") {
                e.rowElement.classList.add("primary-gradient");
            }
        },
        async afterSearch() { 

            // if (this.txtStatus == 'Process') {
            //     this.isDisabledProcess = true;
            //     this.isDisabledRemove = false;
            //     this.isDisabledMakeSlip = false;
            //     this.isDisabledCancelSlip = true;
            // }
            // if (this.txtStatus == 'Make Slip') {
                
            //     this.isDisabledProcess = true;
            //     this.isDisabledRemove = true;
            //     this.isDisabledMakeSlip = true;
            //     this.isDisabledCancelSlip = false;
            // }
        },
        async onClickButton(obj) {
            switch (obj) {
                case 'btnSearch':
                    this.$refs.grdData.loadData();

                    break;
                case 'btnProcess':
                    this.action = "process";
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_process " + this.dt_month + "?"));
                    break;
                case 'btnMakeSlip':
                    this.action = "makeslip";
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_make_slip?"));
                    break;
                case 'btnCancelSlip':
                    if (this.txtSeqRight == "" || this.txtSeqRight == undefined || this.txtSeqRight == null) {
                        return this.showNotification("warning", this.$t("you_must_select_one_slip"), "", 1000);
                    } else {
                        this.action = "cancelslip";
                        this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_cancel_slip?"));
                    }

                    break;
                case 'btnRemove':
                    this.action = "remove";
                    this.$refs.refConfirmDialog.showConfirm(this.$t("are_you_sure_you_want_to_remove_data?"));
                    break;
                case 'btnPrint':
                    this.onReport();
                    break;
            }
        },
        async confirmMaster() {
            if (this.action == "process") {
                this.dt_timer = true;
                this.lbl_NextStep = this.$t("processing_step_1") + '...';
                this.getProcess();
            } else if (this.action == "makeslip") {
                const dso1 = {
                    type: "process",
                    updpro: "AC_PRO_6085120_MAKE_SLIP",
                    para: [this.sel_Company, this.lstBizCenter, this.dt_month, this.lstBizPlace]
                };
                const result1 = await this._dsoCall(dso1, "process", false);
                if (result1) {
                    this.showNotification("success", this.$t("make_slip_sucessfull"), "", 5000);
                    this.getLeftData();
                    await this.$refs.grdData.loadData([this.sel_Company, this.dt_month, this.lstBizCenter, result[0].PK]);
                }
            } else if (this.action == "cancelslip") {
                const dso2 = {
                    type: "process",
                    updpro: "AC_PRO_6085120_CANCEL_SLIP",
                    para: [this.sel_Company, this.lstBizCenter, this.dt_month, this.txtSeqRight, this.lstBizPlace]
                };
                const result2 = await this._dsoCall(dso2, "process", false);
                if (result2) {
                    this.showNotification("success", 'Done', "", 5000);
                    this.getLeftData();
                    await this.$refs.grdData.loadData([this.sel_Company, this.dt_month, this.lstBizCenter, 0]);
                }
            } else if (this.action == "remove") {
                const dso3 = {
                    type: "process",
                    updpro: "AC_PRO_6085120_REMOVE",
                    para: [this.sel_Company, this.dt_month, this.lstBizCenter, this.lstBizPlace]
                };
                const result3 = await this._dsoCall(dso3, "process", false);
                if (result3) {
                    this.getLeftData();
                    this.showNotification("success", this.$t("remove_sucessfull"), "", 5000);
                    // await this.$refs.grdData.loadData([this.sel_Company, this.dt_month, this.lstBizCenter, result[0].PK]);
                }
            }
        },
        async getProcess() {
            const dso = {
                type: "process",
                updpro: "AC_PRO_6085120_PROCESS",
                para: [this.sel_Company, this.lstBizCenter, this.dt_month, this.lstBizPlace]
            };
            const result = await this._dsoCall(dso, "process", false);
            if (result) {
                this.lbl_NextStep = this.$t("processing_step_2_stock_mat1"); 
                this.getProcessMat1()
            } else {
                this.lbl_NextStep = this.$t("process_failed_step_1");
                this.showNotification("warning", this.$t("process_failed_step_1"), "");
                  setTimeout(() => {
                        this.lbl_NextStep = '';
                        this.dt_timer = false;
                    }, 5000);
            }
            /*--[vng-154/dvg] 2022.11.23 close; add process mat stock 1 2
            if (result) {
                this.lbl_NextStep = this.$t("process_complete");
                this.showNotification("success", 'Done', "", 5000);
                this.getLeftData();
                // await this.$refs.grdData.loadData([this.sel_Company, this.dt_month, this.lstBizCenter, result[0].PK]);
            } else {
                this.lbl_NextStep = this.$t("process_failed_step_1");
                this.showNotification("warning", this.$t("process_failed_step_1"), "");
            }
            setTimeout(() => {
                this.lbl_NextStep = '';
                this.dt_timer = false;
            }, 5000);*/
        },
        async getProcessMat1() {
            const dso = {
                type: "process",
                updpro: "AC_PRO_6085120_MAT1_PROCESS",
                para: [this.sel_Company, this.lstBizCenter, this.dt_month, this.lstBizPlace]
            };
            const result = await this._dsoCall(dso, "process", false);
            if (result) {
                this.lbl_NextStep = this.$t("processing_step_3_stock_mat2"); 
                this.getProcessMat2()
            } else {
                this.lbl_NextStep = this.$t("processing_step_2_stock_mat1");
                this.showNotification("warning", this.$t("processing_step_2_stock_mat1"), "");
                setTimeout(() => {
                        this.lbl_NextStep = '';
                        this.dt_timer = false;
                    }, 5000);
            }
        },
        async getProcessMat2() {
            const dso = {
                type: "process",
                updpro: "AC_PRO_6085120_MAT2_PROCESS",
                para: [this.sel_Company, this.lstBizCenter, this.dt_month, this.lstBizPlace]
            };
            const result = await this._dsoCall(dso, "process", false);
            if (result) {
                this.lbl_NextStep = this.$t("process_complete");
                this.showNotification("success", 'Done', "", 5000);
                this.getLeftData(); 
            } else {
                this.lbl_NextStep = this.$t("processing_step_3_stock_mat2");
                this.showNotification("warning", this.$t("processing_step_3_stock_mat2"), "");
            }
            setTimeout(() => {
                this.lbl_NextStep = '';
                this.dt_timer = false;
            }, 5000);
        },
        async onCellClickGridLeft(item) {
            // console.log(item)
            this.dt_month = item.STD_YM;
            this.lstBizCenter = item.TAC_ABCENTER_PK;
            this.txtSeqRight = item.PK;
            this.txtStatus = item.STATUS;

            // if (this.txtStatus == 'Process') {
            //     this.isDisabledProcess = true;
            //     this.isDisabledRemove = false;
            //     this.isDisabledMakeSlip = false;
            //     this.isDisabledCancelSlip = true;
            // }
            // if (this.txtStatus == 'Make Slip') {
                
            //     this.isDisabledProcess = true;
            //     this.isDisabledRemove = true;
            //     this.isDisabledMakeSlip = true;
            //     this.isDisabledCancelSlip = false;
            // }

            await this.$refs.grdData.loadData([this.sel_Company, this.dt_month, this.lstBizCenter, item.PK]);
        },
        async getBizPlace() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.sel_Company, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async onReport() {
            let p_param = [this.dt_month, this.sel_Company];
            let report_path = "";
            let report_name = "";
            let excel = [];
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBizPlace);
            console.log(BizPlace_info);
            let l_company = BizPlace_info.TEXT;
            let l_address = BizPlace_info.ADDR_NM1;
            let l_month = "Period : " + moment(this.dt_month).format("MM/YYYY");
            let l_date = moment().format("DD/MM/YYYY");

            // report_path = "/report/"+  report_info.VAL2 + "/" + "rpt_6085120_MFT.xlsx"; //"report/60/85/
            // report_name = report_info.VAL3+"_"+this.user.USER_ID+".xlsx"; 

            report_path = "report/60/85/rpt_6085120_MFT.xlsx";
            report_name = "rpt_6085120_MFT" + "_" + this.user.USER_ID + ".xlsx";

            excel = [
                //sheet1
                {
                    sheet: 1,
                    insertRange: [{
                            range: "A1:V5",
                            data: {
                                COMPANY: l_company,
                                ADDRESS: l_address,
                                MONTH: l_month,
                                PRINF_DATE: l_date
                            }
                        }, //header
                    ],
                    insertRows: [{
                        startRow: 7,
                        proc: "AC_RPT_6085120",
                        params: [...p_param],
                        sumColumns: ["PROD_QTY", "MAT_AMT", "DIRECT_LABOR_AMT", "GENNERAL_COST", "SUB_TTCOST_AMT", "SUB_UNIT_COST_AMT"],
                        total: [{
                            column: null,
                            isDisplay: true,
                            type: "SUM",
                            text: "Total: ",
                            isMerge: true,
                            isGrandTotal: true,
                            font: {
                                size: 13,
                                bold: true
                            },
                            merge: {
                                from: 1,
                                to: 3
                            },
                            fill: {
                                type: 'pattern',
                                pattern: 'solid',
                                fgColor: {
                                    argb: 'f9ffa8'
                                },
                                bgColor: {
                                    argb: 'f9ffa8'
                                }
                            }
                        }],
                    }, ],
                },
            ];

            if (!report_path) {
                this.showNotification(
                    "danger",
                    this.$t("please_select_report"),
                    "",
                    4000
                );
                return;
            }
            const res = await this.$axios.$get('/dso/makereport', {
                responseType: "blob",
                params: {
                    template: report_path,
                    excel: JSON.stringify(excel)
                }
            });
            if (res && res.size > 0) {
                this._ExcelSaveAs(res, report_name);
            } else {
                this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
            }
            this.isProcessing = false;
        },
        /*-------openDialog ---------------*/
        onCellClick(row) {
            this.grdData_PK = row.data.PK;
            this.$refs.grdMat.loadData();
            this.$refs.grdCost.loadData();
        },
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
