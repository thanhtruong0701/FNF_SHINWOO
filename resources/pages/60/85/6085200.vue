<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize">
        <v-row no-gutters class=" pl-2 pt-2">
            <v-col cols="4">
                <v-row no-gutters class="pb-2">
                    <v-col cols="12">
                        <v-card>
                            <v-row no-gutters class="pl-3 pr-3 pt-3 pb-3">
                                <v-col cols="12">
                                    <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-value="PK" item-text="TEXT" @change="changeCompany" />
                                </v-col>
                            </v-row>
                            <v-row no-gutters class="pl-3 pr-3 pt-3 pb-3">
                                <v-col cols="12">
                                    <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                                </v-col>
                            </v-row>
                            <v-row no-gutters class="pl-3 pt-3 pr-3 pb-3">
                                <v-col cols="5">
                                    <BaseDatePicker v-model="from_date" :label="$t('from_date')" start></BaseDatePicker>
                                </v-col>
                                <v-col cols="4" class="pl-2 ">
                                    <BaseDatePicker v-model="to_date" :label="$t('to_date')" default></BaseDatePicker>
                                </v-col>
                                <v-col cols="3" class="pl-2">
                                    <div class="d-flex justify-end">
                                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="getLeftData()" :disabled="isProcessing" />
                                    </div>
                                </v-col>
                            </v-row>
                            <v-row no-gutters class="pl-3 pr-3 pt-3 pb-3">
                                <v-col cols="7">
                                    <BaseInput :label="$t('voucher_no')" v-model="txtVoucherNo" />
                                </v-col>
                                <v-col cols="5" class="pl-2">
                                    <BaseInput :label="$t('seq')" v-model="txtSeq" />
                                </v-col>
                            </v-row>
                        </v-card>
                    </v-col>
                </v-row>
                <v-row>
                    <DataGridView ref="grdMstLeft" :max_height="limitHeight" :header="[
                                {
                                    dataField: 'VOUCHER_NO',
                                    caption: this.$t('voucher_no'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'TRANS_DT',
                                    caption: this.$t('trans_dt'),
                                    allowEditing: false,
                                    dataType: 'date'
                                },
                                {
                                    dataField: 'ACCOUNT_VOUCHER_NO',
                                    caption: this.$t('acc_voucher_no'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'ACCOUNT_SEQ_NO',
                                    caption: this.$t('acc_seq_no'),
                                    allowEditing: false,
                                }
                            ]" sel_procedure="AC_SEL_6085200_SEARCH" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
                                this.sel_Company,
                                this.lstBizPlace,
                                this.txtVoucherNo,
                                this.txtSeq,
                                this.from_date,
                                this.to_date,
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
                                        <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonMST('btnAddNewMaster')" :disabled="isProcessing" />
                                        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButtonMST('btnSaveMaster')" :disabled="isProcessing" />
                                        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButtonMST('btnDeleteMaster')" :disabled="isProcessing" />
                                        <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClickButtonMST('btnPrint')" :disabled="isProcessing" />
                                    </div>
                                </v-col>
                            </v-row>
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="3">
                                    <BaseSelect :label="$t('company')" v-model="mstData.TCO_COMPANY_PK" :lstData="cbo_Company1" item-value="PK" item-text="TEXT" @change="OnChangeCompany" />
                                </v-col>
                                <v-col cols="3" class="pl-2">
                                    <BaseSelect :label="$t('biz_palce')" v-model="mstData.TCO_BUSPLACE_PK" :lstData="bizPlaceList1" item-value="PK" item-text="TEXT" @change="OnChangBiz"/>
                                </v-col>
                                <v-col cols="2" class="pl-2">
                                    <BaseSelect :label="$t('voucher_type')" v-model="mstData.VOUCHER_TYPE" :lstData="voucherList" item-value="CODE" item-text="NAME" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseCheckbox v-model="mstData.AUTO_YN" :label="$t('auto')" true-value="Y" false-value="N" />
                                </v-col>
                                <v-col cols="1" class="pl-2">
                                    <BaseInput :label="$t('tr_seq')" v-model="mstData.TR_SEQ" />
                                </v-col>
                                <v-col cols="2" class="pl-2 pr-5">
                                    <BaseInput :label="$t('voucher_no')" :readonly="mstData.AUTO_YN == 'Y'" v-model="mstData.VOUCHER_NO" acntoutline />
                                </v-col>
                            </v-row>
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="2">
                                    <BaseDatePicker v-model="mstData.TRANS_DT" :label="$t('trans_date')" start></BaseDatePicker>
                                </v-col>
                                <v-col cols="4" class="pl-2">
                                    <BaseInput :label="$t('department')" v-model="mstData.DEPARTMENT" />
                                </v-col>
                                <v-col cols="4" class="pl-2">
                                    <BaseInput ref="mstData.EMP_ID" :label="$t('proposed_by')" :placeholder="$t('doubleclick_to_get_data')" v-model="mstData.EMP_ID" @dblClick="openEmployeeDialog()">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openEmployeeDialog()">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_emp') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onClearEMP()">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                <v-col cols="2" class="pl-5">
                                    <b style="color:red; ">{{$t('')}} {{ mstData.STATUS}}</b>
                                </v-col>
                            </v-row>
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="5">
                                    <BaseInput ref="mstData.TR_TYPE" :label="$t('tr_type')" :placeholder="$t('doubleclick_to_get_data')" v-model="mstData.TRANS_NAME" @dblClick="openTransactionTypeDialog()">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openTransactionTypeDialog()">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_type') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onClearTrType()">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                <v-col cols="5" class="pl-2">
                                    <BaseInput ref="mstData.ACC_NAME" :label="$t('debit_account')" :placeholder="$t('doubleclick_to_get_data')" v-model="mstData.ACC_NAME" @dblClick="openAccountDialog()">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog()">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_acc') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onClearAcc()">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                <!-- <v-col md="1" class="text-left">
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFill('ACC')" v-on="on">
                                                <v-icon>mdi-content-duplicate</v-icon>
                                            </v-btn>
                                        </template>
                                        <span>{{ $t("fill_acc_dr") }}</span>
                                    </v-tooltip>
                                </v-col> -->
                            </v-row>
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="5">
                                    <BaseInput :label="$t('desc')" v-model="mstData.REMARK" />
                                </v-col>
                                <v-col cols="5" class="pl-2">
                                    <BaseInput :label="$t('local_desc')" v-model="mstData.REMARK2" />
                                </v-col>
                            </v-row>
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="5">
                                    <BaseSelect :label="$t('get_data')" v-model="lstGetData" :lstData="getDataList" item-value="CODE" item-text="NAME" />
                                </v-col>
                                <v-col cols="5" class="pl-2">
                                    <v-row align="center" justify="space-between" no-gutters>
                                        <v-col md="10">
                                            <BaseSelect :label="$t('WH')" v-model="sel_WH" :lstData="wareHouseList" item-value="CODE" item-text="NAME" />
                                        </v-col>
                                        <v-col md="2" class="text-left">
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFill('WH')" v-on="on">
                                                        <v-icon>mdi-content-duplicate</v-icon>
                                                    </v-btn>
                                                </template>
                                                <span>{{ $t("fill_wh") }}</span>
                                            </v-tooltip>
                                        </v-col>
                                    </v-row>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="12" align="right">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonDTL('btnAddNewD')" :disabled="isProcessing" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButtonDTL('btnSaveD')" :disabled="isProcessing" />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButtonDTL('btnDeleteD')" :disabled="isProcessing" />
                            </div>
                        </v-col>
                    </v-row>
                    <v-row dense class="pl-5">
                        <DataGridView ref="grdDetail" :header="header_Name" select_mode="Multiple" :auto_load="true" :max_height="this.windowHeight - 400" sel_procedure="AC_SEL_6085200_DTL" upd_procedure="AC_UPD_6085200_DTL" :filter_paras="[
                                    this.mstData.PK
                                ]" :update_paras="[
                                    'PK',
                                    'SLIP_NO',
                                    'TCO_ITEM_PK',
                                    'ITEM_CODE',
                                    'ITEM_NAME',
                                    'UOM',
                                    'QTY',
                                    'UPRICE',
                                    'TRANS_AMT',
                                    'BOOKS_AMT',
                                    'DEBIT_ACCTCODE_PK',
                                    'CREDIT_ACCTCODE_PK',
                                    'REMARK',
                                    'REMARK2',
                                    'TIN_WAREHOUSE_PK',
                                    'TAC_ABPL_PK',
                                    'TAC_OMCOST_PRICER_PK',
                                    'TIN_STOCKTR_PK',
                                ]" @row-updated='onChangGrid'  @onSelectionChanged="selectionGrid" @onRowPrepared="onRowPrepared" @cellDblClick="openDialogDtl" />
                    </v-row>
                </v-card>
            </v-col>
        </v-row>
        <alert-dialog ref="alertDialog"></alert-dialog>
        <confirm-dialog ref="refConfirmDialog" @onConfirm="confirmMaster"></confirm-dialog>
        <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount"></account-dialog>
        <warehouse-acc-dialog ref="warehouseDialog" :companyPK="user.TCO_COMPANY_PK" :multiSelectMode="false" @callBackData="onGetDataWH"></warehouse-acc-dialog>
        <transaction-type-dialog ref="transTypeDialog" @returnTransactionTypeInfo="mappingTransType"></transaction-type-dialog>
        <employee-dialog ref="employeeDialog" :companyPK="user.TCO_COMPANY_PK" :multiSelectMode="false" @callBackData="mappingEmployees" p_store="AC_SEL_6010030_POPUP"></employee-dialog>
        <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="callBackPLCenter"></cost-center-dialog>
        <get-data-so-dialog ref="getDataTODialog" @callBackData="onSelectItemInfoTO"></get-data-so-dialog>
        <item-acc-group-dialog ref="groupItemDialog" :multiSelectMode="false" :hideSelect="false" @returnGrpItemInfo="mappingItem"></item-acc-group-dialog>
    </v-container>
    </template>
    
    <!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 
    
    <script>
    /*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import ConfirmDialog from "@/components/dialog/ConfirmDialog";
    import AlertDialog from "@/components/dialog/AlertDialog";
    import AccountDialog from "@/components/dialog/AccountDialog";
    import CostCenterDialog from '@/components/dialog/CostCenterDialog';
    import EmployeeDialog from '@/components/dialog/EmployeeDialog';
    import WarehouseAccDialog from '@/components/dialog/WarehouseAccDialog';
    import TransactionTypeDialog from '@/components/dialog/TransactionTypeDialog';
    import GetDataTODialog from "@/components/dialog/GetDataTODialog";
    import ItemAccGroupDialog from "@/components/dialog/ItemAccGroupDialog";
    /*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
    export default {
        /*############### DEFAULT #######################*/
        layout: "default",
        middleware: "user",
        /*############### components ####################*/
        components: {
            ConfirmDialog,
            AlertDialog,
            AccountDialog,
            WarehouseAccDialog,
            CostCenterDialog,
            EmployeeDialog,
            TransactionTypeDialog,
            'get-data-so-dialog': GetDataTODialog,
            ItemAccGroupDialog,
        },
        /*############### data ##########################*/
        data: () =>
            ({
                //Grid left
                sel_Company: "",
                cbo_Company: [],
                bizPlaceList: [],
                lstBizPlace: "",
                txtVoucherNo: "",
                txtSeq: "",
                from_date: "",
                to_date: "",
    
                //Grid right master
                cbo_Company1: [],
                bizPlaceList1: [],
                voucherList: [],
                lstGetData: "",
                getDataList: [],
                sel_WH: "",
                wareHouseList: [],
                txtAcc_CD: "",
                txtAcc_NM: "",
                txt_WH:"",
                txt_WH_PK:"",
                mstData: {},
                mstParas: [],
                arrGridData: [],
                header_Name: [],
                itemClickRow: "",
                action_popup: "",
    
                mstParas: [],
                selectedRow: [],
                searchVoucherList: [],
    
            }),
        /*############### created #######################*/
        async created() {
            this.getCompanyList();
            this.getListCodes();
            this.initPara();
            this.initMasterData();
        },
        /*############### watch ######################*/
        watch: {
            "mstData.AUTO_YN"(val) {
                if (val == "Y") {
                    this.mstData.VOUCHER_NO = "";
                }
            },
            sel_WH(val){
                if(val){
                    if (val) {
                        const l_WH = this.wareHouseList.find(x => x.CODE == val);
                        this.txt_WH = l_WH.NAME;
                        this.txt_WH_PK = l_WH.CODE;
                    }
                }
            }
    
        },
        /*############### computed ######################*/
        computed: {
            user() {
                return this.$store.getters["auth/user"]
            },
            limitHeight() {
                return this.windowHeight - 350
            },
            limitHeight_DTL() {
                return this.windowHeight - 330
            },
        },
        /*############### mounted #######################*/
        mounted() {
            this.sel_Company = this.user.TCO_COMPANY_PK;
            this.mstData.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
            this.grdDetail();
        },
        /*############### methods #######################*/
        methods: {
            async getListCodes() {
                const commoncode = await this._getCommonCode2(
                    [
                        "EACAB004",
                        "EACAB047",
                    ],
                    this.sel_Company
                );
                //voucher type
                this.searchVoucherList = await this._callProcedure("ac_sel_voucher_type", [
                    this.sel_Company,
                    "ACBG0130",
                    "XNL",
                ]);
    
                this.voucherList = [...this.searchVoucherList];
                // voucher YN EACAB004
                var get_auto = "",
                    arr_auto = commoncode[0];
                console.log(arr_auto);
                for (var i = 0; i < arr_auto.length; i++) {
    
                    if (arr_auto[i].DEF_YN == 'Y') {
                        get_auto = arr_auto[i].CODE;
                        this.mstData.AUTO_YN = arr_auto[i].CODE;
                        this._getAutoYn = arr_auto[i].CODE;
                    }
                }
                if (get_auto == "") {
                    this.mstData.AUTO_YN = "N";
                    this._getAutoYn = "N";
                }
                this.getDataList = commoncode[1];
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
            async onClickButtonMST(obj) {
                switch (obj) {
                    case 'btnAddNewMaster':
                        this.initMasterData();
                        this.$refs.grdDetail.Clear();
                        break;
                    case 'btnSaveMaster':
                        if (this.mstData._rowstatus != "i" && this.mstData._rowstatus != "d") {
                            this.mstData._rowstatus = "u";
                            this.$refs.grdDetail.saveData();
                        }
                        const dso = {
                            type: "control",
                            selpro: "AC_SEL_6085200_MST",
                            updpro: "AC_UPD_6085200_MST",
                            para: [this.mstData.PK],
                            elname: this.mstParas,
                            data: this.mstData,
                        };
                        let row = await this._dsoCall(dso, "update", true);
                        if (row) {
                            this.mstData = {
                                ...row
                            };
                            await this.$refs.grdMstLeft.loadData();
                        }
                        break;
                    case 'btnDeleteMaster':
                        if (!this.mstData.PK) {
                            return this.showNotification(
                                "warning",
                                this.$t("please_save_data_firstly"),
                                "",
                                5000
                            );
                        }
                        this.action = "delete";
                        this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_delete_this_slip"));
                        break;
                    case 'btnPrint':
                        break;
                }
            },
            async confirmMaster() {
                if (this.action == "delete") {
                    this.mstData._rowstatus = "d";
                    const dso = {
                        type: "control",
                        selpro: "AC_SEL_6085200_MST",
                        updpro: "AC_UPD_6085200_MST",
                        para: [this.mstData.PK],
                        elname: this.mstParas,
                        data: this.mstData,
                    };
                    let row = await this._dsoCall(dso, "update", false);
                    this.initMasterData();
                    await this.$refs.grdMstLeft.loadData();
    
                }
            },
            async onCellClickGridLeft(item) {
                console.log(item);
                await this.searchMaster(item.PK);
            },
            async searchMaster(p_tac_bg_inforh_pk) {
                const dso = {
                    type: "control",
                    selpro: "AC_SEL_6085200_MST",
                    para: [p_tac_bg_inforh_pk],
                };
                let row = await this._dsoCall(dso, "select", false);
                if (row) {
                    this.mstData = {
                        ...row
                    };
                    await this.$refs.grdDetail.loadData([p_tac_bg_inforh_pk]);
                }
            },
            async onClickButtonDTL(obj) {
                switch (obj) {
                    case 'btnAddNewD':
                        if (this.mstData.PK == 0 || this.mstData.PK == '' || this.mstData.PK == 'null') {
                            return this.showNotification(
                                "warning",
                                this.$t("PLS_CHOOSE_ONE_ROW_MASTER"),
                                "",
                                1000
                            );
                        }
                        this.$refs.grdDetail.reRender();
                        if (this.lstGetData == "TO") {
                            this.$refs.getDataTODialog.dialogIsShow = true;
                        } else {
                            this.$refs.grdDetail.addRowStruct({
                                PK: "",
                                SEQ: this.$refs.grdDetail.getDataSource().length + 1,
                                TCO_COMPANY_PK: this.mstData.TCO_COMPANY_PK,
                                TCO_BUSPLACE_PK: this.mstData.TCO_BUSPLACE_PK,
                                SLIP_NO: '',
                                TCO_ITEM_PK: '',
                                TCO_ITEM_PK: '',
                                ITEM_CODE: '',
                                ITEM_NAME: '',
                                UOM: '',
                                QTY: 0,
                                UPRICE: 0,
                                TRANS_AMT: 0,
                                BOOKS_AMT: 0,
                                DEBIT_ACCTCODE_PK: this.mstData.TAC_ABACCTCODE_PK,
                                DEBIT_AC_CD: this.mstData.AC_CD,
                                DEBIT_AC_NM: this.mstData.AC_NM,
                                CREDIT_ACCTCODE_PK: "",
                                CREDIT_AC_CD: "",
                                CREDIT_AC_NM: "",
                                REMARK: "",
                                REMARK2: "",
                                TAC_ABPL_PK: "",
                                PL_CD: "",
                                PL_NM: "",
                                TAC_OMCOST_PRICER_PK: this.mstData.PK,
                                WH_NAME: this.txt_WH,
                                TIN_WAREHOUSE_PK: this.txt_WH_PK
                            });
                        }
                        break;
                    case 'btnSaveD':
                        this.$refs.grdDetail.saveData();
                        break;
                    case 'btnDeleteD':
                        this.$refs.grdDetail.deleteRows();
                        break;
                }
            },
            /*-------openDialog ---------------*/
            openDialogDtl(row) {
                this.itemClickRow = row;
                if (row.column.dataField == "WH_NAME") {
                    this.$refs.warehouseDialog.dialogIsShow = true;
                    //this.selectedRow = { ...row };
                } else if (row.column.dataField == "DEBIT_AC_CD" || row.column.dataField == "DEBIT_AC_NM") {
                    this.action_popup = 'acc_dr';
                    this.$refs.accountDialog.dialogIsShow = true;
                } else if (row.column.dataField == "CREDIT_AC_CD" || row.column.dataField == "CREDIT_AC_NM") {
                    this.action_popup = 'acc_cr';
                    this.$refs.accountDialog.dialogIsShow = true;
                } else if (row.column.dataField == "PL_CD" || row.column.dataField == "PL_NM") {
                    this.$refs.refPLCenter.dialogIsShow = true;
                } else if (row.column.dataField == "ITEM_CODE" || row.column.dataField == "ITEM_NAME") {
                    this.$refs.groupItemDialog.dialogIsShow = true;
                }
            },
            // ----------------- Employee -----------------------------
            openEmployeeDialog() {
                this.$refs.employeeDialog.dialogIsShow = true;
            },
            mappingEmployees(item) {
                this.mstData.EMP_ID = item.EMP_ID + ' - ' + item.FULL_NAME;
                this.mstData.THR_EMPLOYEE_PK = item.PK;
            },
            onClearEMP() {
                this.mstData.EMP_ID = "";
                this.THR_EMPLOYEE_PK = "";
            },
            // ----------------- TransType -----------------------------
            openTransactionTypeDialog() {
                this.$refs.transTypeDialog.dialogIsShow = true;
            },
            mappingTransType(item) {
                this.mstData.TRANS_NAME = item.trans.TR_TYPE + " - " + item.trans.TR_TPNM;
                this.mstData.TAC_ABTRTYPE_PK = item.trans.PK;
                this.mstData.REMARK = this.mstData.REMARK ? this.mstData.REMARK : item.trans.DESCRIPT;
                this.mstData.REMARK2 = this.mstData.REMARK2 ? this.mstData.REMARK2 : item.trans.DESCRIPTLOCAL;
    
                this.mstData.TAC_ABACCTCODE_PK = item.debit.length > 0 ? item.debit[0].PK : null;
                this.mstData.ACC_NAME = item.debit.length > 0 ? item.debit[0].AC_CD + " - " + item.debit[0].AC_NM : '';
            },
            onClearTrType() {
                this.mstData.TRANS_NAME = "";
                this.mstData.TAC_ABTRTYPE_PK = null;
                this.mstData.REMARK = ""
                this.mstData.REMARK2 = "";
            },
            // ----------------- Account Code -----------------------------
            openAccountDialog() {
                this.action_popup = "";
                this.$refs.accountDialog.dialogIsShow = true;
            },
            mappingAccount(item) {
                console.log(this.action_popup);
                if (this.action_popup == 'acc_dr') {
                    this.$refs.grdDetail.setCellValue(
                        "DEBIT_AC_CD",
                        item.AC_CD,
                        this.itemClickRow.data.PK
                    );
                    this.$refs.grdDetail.setCellValue(
                        "DEBIT_AC_NM",
                        item.AC_NM,
                        this.itemClickRow.data.PK
                    );
                    this.$refs.grdDetail.setCellValue(
                        "DEBIT_ACCTCODE_PK",
                        item.PK,
                        this.itemClickRow.data.PK
                    );
                } else if (this.action_popup == 'acc_cr') {
                    this.$refs.grdDetail.setCellValue(
                        "CREDIT_AC_CD",
                        item.AC_CD,
                        this.itemClickRow.data.PK
                    );
                    this.$refs.grdDetail.setCellValue(
                        "CREDIT_AC_NM",
                        item.AC_NM,
                        this.itemClickRow.data.PK
                    );
                    this.$refs.grdDetail.setCellValue(
                        "CREDIT_ACCTCODE_PK",
                        item.PK,
                        this.itemClickRow.data.PK
                    );
                } else {
                    this.mstData.TAC_ABACCTCODE_PK = item.PK;
                    this.txtAcc_CD = item.AC_CD;
                    this.txtAcc_NM = item.AC_NM;
                    this.mstData.ACC_NAME = item.AC_CD + " - " + item.AC_NM;
                }
            },
            onClearAcc() {
                this.mstData.TAC_ABACCTCODE_PK = null;
                this.mstData.ACC_NAME = ""
            },
            //-------------------------------
            onGetDataWH(item) {
                this.$refs.grdDetail.setCellValue(
                    "WH_NAME",
                    item.WH_ID,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdDetail.setCellValue(
                    "TIN_WAREHOUSE_PK",
                    item.PK,
                    this.itemClickRow.data.PK
                );
    
            },
            //-------------- 
            async callBackPLCenter(item) {
                this.$refs.grdDetail.setCellValue(
                    "PL_CD",
                    item.CODE,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdDetail.setCellValue(
                    "PL_NM",
                    item.NAME,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdDetail.setCellValue(
                    "TAC_ABPL_PK",
                    item.PK,
                    this.itemClickRow.data.PK
                );
            },
            //-------------- -----------------------
            async mappingItem(item) {
                this.$refs.grdDetail.setCellValue(
                    "ITEM_CODE",
                    item.ITEM_CODE,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdDetail.setCellValue(
                    "ITEM_NAME",
                    item.ITEM_NAME,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdDetail.setCellValue(
                    "TCO_ITEM_PK",
                    item.PK,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdDetail.setCellValue(
                    "UOM",
                    item.UOM,
                    this.itemClickRow.data.PK
                );
            },
            selectionGrid({selectedRowsData }) {
                this.arrGridData = selectedRowsData.map(x => x.PK);
            },
            onFill(obj) {
                switch (obj) {
                    case "WH":
                        for (let i = 0; i < this.arrGridData.length; i++) {
                            this.$refs.grdDetail.setCellValue("WH_NAME", this.txt_WH, this.arrGridData[i]);
                            this.$refs.grdDetail.setCellValue("TIN_WAREHOUSE_PK", this.txt_WH_PK, this.arrGridData[i]);
                        }
                        break;
                    // case "ACC":
                    //     for (let i = 0; i < this.arrGridData.length; i++) {
                    //         this.$refs.grdDetail.setCellValue("DEBIT_AC_CD", this.mstData.AC_CD, this.arrGridData[i]);
                    //         this.$refs.grdDetail.setCellValue("DEBIT_AC_NM", this.mstData.AC_NM, this.arrGridData[i]);
                    //         this.$refs.grdDetail.setCellValue("DEBIT_ACCTCODE_PK", this.mstData.TAC_ABACCTCODE_PK, this.arrGridData[i]);
                    //     }
                    //     break;
                }
            },
            async getCompanyList() {
                const dso = {
                    type: "list",
                    selpro: "SYS_SEL_LIST_COMPANY",
                    para: [this.user.PK]
                };
                const result = await this._dsoCall(dso, "select", false);
                if (result) {
                    this.cbo_Company = result;
                    this.cbo_Company1 = result;
                    this.sel_Company = this.cbo_Company[0].PK;
                    this.mstData.TCO_COMPANY_PK = this.cbo_Company[0].PK;
                } else {
                    this.cbo_Company = [];
                    this.cbo_Company1 = [];
                    this.sel_Company = "";
                }
                this.getBizPlace();
            },
            async getBizPlace() {
                this.bizPlaceList = [];
                const dso_bizplace_list = {
                    type: 'list',
                    selpro: 'SYS_SEL_BIZ_PLACE_v2',
                    para: [this.sel_Company, this.user.PK]
                }
                this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false, 'acntStyle')
                if (this.bizPlaceList.length > 0) {
                    this.lstBizPlace = this.bizPlaceList[0].PK;
                }
            },
            async getWHList() {
                const dso_warehouse_list = {
                        type: 'list',
                        selpro: 'AC_SEL_6080021_AC_WH_NC',
                        para: [this.mstData.TCO_COMPANY_PK,this.mstData.TCO_BUSPLACE_PK],
                    };
                this.wareHouseList = await this._dsoCall(dso_warehouse_list, 'select', false);
                if (this.wareHouseList.length > 0) {
                    this.sel_WH = this.wareHouseList[0].PK;
                }
            },
            async changeCompany() {
                this.getBizPlace();
            },
            async OnChangeCompany() {
                this.bizPlaceList1 = [];
                const dso_bizplace_list = {
                    type: "list",
                    selpro: "SYS_SEL_BIZ_PLACE_V2",
                    para: [this.mstData.TCO_COMPANY_PK, this.user.PK],
                };
                this.bizPlaceList1 = await this._dsoCall(
                    dso_bizplace_list,
                    "select",
                    false
                );
                if (this.bizPlaceList1.length > 0) {
                    this.mstData.TCO_BUSPLACE_PK = this.bizPlaceList1[0].PK;
                }
            },
            async OnChangBiz(){
                this.getWHList();
            },
            onChangGrid(row, colName) {
                var l_tramt = 0;
                var l_bkamt = 0;
                if (colName === "UPRICE" || colName === "QTY") {
                    l_tramt = Math.round(Number(row.data.UPRICE) * Number(row.data.QTY),
                        2
                    );
                    l_bkamt = Math.round(Number(l_tramt), 0);
    
                    row.data.TRANS_AMT = l_tramt;
                    row.data.BOOKS_AMT = l_bkamt;
                }
            },
            onSelectItemInfoTO(item) {
                console.log(item);
                for (let i = 0; i < item.length; i++) {
                    this.$refs.grdDetail.addRowStruct({
                        PK: "",
                        TCO_ITEM_PK: item[i].TCO_ITEM_PK,
                        ITEM_CODE: item[i].ITEM_CODE,
                        ITEM_NAME: item[i].ITEM_NAME,
                        UOM: item[i].UOM,
                        QTY: item[i].OUTPUT_QTY,
                        UPRICE: item[i].UNIT_PRICE,
                        TRANS_AMT: item[i].INV_AMOUNT,
                        BOOKS_AMT: item[i].INV_AMOUNT,
                        DEBIT_ACCTCODE_PK: this.mstData.TAC_ABACCTCODE_PK,
                        AC_CD: this.mstData.AC_CD,
                        AC_NM: this.mstData.AC_NM,
                        CREDIT_ACCTCODE_PK: "",
                        CREDIT_AC_CD: "",
                        CREDIT_AC_NM: "",
                        REMARK: "",
                        REMARK2: "",
                        WH_NAME: item[i].WH_NAME,
                        TIN_WAREHOUSE_PK: item[i].TLG_IN_STORAGE_PK,
                        TAC_ABPL_PK: null,
                        PL_CD: "",
                        PL_NM: "",
                        TAC_OMCOST_PRICER_PK: this.mstData.PK
                    })
                }
            },
            initPara() {
                this.mstParas = [
                    "_rowstatus",
                    "PK",
                    "TCO_COMPANY_PK",
                    "TCO_BUSPLACE_PK",
                    "VOUCHER_TYPE",
                    "VOUCHER_NO",
                    "ACCOUNT_SEQ_NO",
                    "TRANS_DT",
                    "THR_EMPLOYEE_PK",
                    "EMP_ID",
                    "TAC_ABTRTYPE_PK",
                    "TR_TYPE",
                    "TR_TPNM",
                    "TAC_ABACCTCODE_PK",
                    "ACC_NAME",
                    "REMARK",
                    "REMARK2",
                    "TRD_TYPE",
                    "STATUS",
                    "AUTO_YN",
                    "TR_SEQ",
                ];
            },
            initMasterData() {
                this.mstData = {
                    _rowstatus: "i",
                    PK: "",
                    TCO_COMPANY_PK: this.mstData.TCO_COMPANY_PK,
                    TCO_BUSPLACE_PK: this.mstData.TCO_BUSPLACE_PK,
                    VOUCHER_TYPE: this.mstData.VOUCHER_TYPE,
                    VOUCHER_NO: "",
                    ACCOUNT_SEQ_NO: "",
                    TRANS_DT: this.mstData.TRANS_DT,
                    THR_EMPLOYEE_PK: this.user.THR_ABEMP_PK,
                    EMP_ID: this.user.USER_NAME,
                    TAC_ABTRTYPE_PK: this.mstData.TAC_ABTRTYPE_PK,
                    TRANS_NAME: this.mstData.TRANS_NAME,
                    TAC_ABACCTCODE_PK: null,
                    AC_CD: "",
                    AC_NM: "",
                    ACC_NAME: "",
                    REMARK: this.mstData.REMARK,
                    REMARK2: this.mstData.REMARK2,
                    TRD_TYPE: this.mstData.TRD_TYPE,
                    STATUS: "New",
                    AUTO_YN: this._getAutoYn,
                    TR_SEQ: "",
                };
            },
            grdDetail() {
                const self = this;
                let head2 = [];
                self.header1 = [{
                        dataField: "SLIP_NO",
                        caption: this.$t("slip_no"),
                        width: "120"
                    },
                    {
                        dataField: "ITEM_CODE",
                        caption: this.$t("item_code"),
                        width: "120",
                        allowEditing: false,
                    },
                    {
                        dataField: "ITEM_NAME",
                        caption: this.$t("item_name"),
                        width: "180",
                        allowEditing: false,
                    },
                    {
                        dataField: "UOM",
                        caption: this.$t("uom"),
                        width: "120"
                    },
                    {
                        dataField: "QTY",
                        caption: this.$t("qty"),
                        width: "120",
                        dataType: 'number',
                        formatFloat: 2,
                        summaryType: 'sum',
                    },
                    {
                        dataField: "UPRICE",
                        caption: this.$t("u_price"),
                        width: "120",
                        dataType: 'number',
                        formatFloat: 2,
                        summaryType: 'sum',
                    },
                    {
                        dataField: "TRANS_AMT",
                        caption: this.$t("trans_amt"),
                        width: "120",
                        dataType: 'number',
                        formatFloat: 2,
                        summaryType: 'sum',
                    },
                    {
                        dataField: "BOOKS_AMT",
                        caption: this.$t("books_amt"),
                        width: "120",
                        dataType: 'number',
                        formatFloat: 0,
                        summaryType: 'sum',
                    },
                    {
                        dataField: "DEBIT_AC_CD",
                        caption: this.$t("debit_code"),
                        width: "120",
                        allowEditing: false,
                    },
                    {
                        dataField: "DEBIT_AC_NM",
                        caption: this.$t("debit_name"),
                        width: "120",
                        allowEditing: false,
                    },
                    {
                        dataField: "CREDIT_AC_CD",
                        caption: this.$t("credit_code"),
                        width: "120",
                        allowEditing: false,
                    },
                    {
                        dataField: "CREDIT_AC_NM",
                        caption: this.$t("credit_name"),
                        width: "120",
                        allowEditing: false,
                    },
                    {
                        dataField: "REMARK",
                        caption: this.$t("description"),
                        width: "120"
                    },
                    {
                        dataField: "REMARK2",
                        caption: this.$t("local_description"),
                        width: "120"
                    },
                    {
                        dataField: "WH_NAME",
                        caption: this.$t("warehouse"),
                        width: "150",
                        allowEditing: false,
                    },
                    {
                        dataField: "PL_CD",
                        caption: this.$t("pl_code"),
                        width: "120",
                        allowEditing: false,
                    },
                    {
                        dataField: "PL_NM",
                        caption: this.$t("pl_name"),
                        width: "180",
                        allowEditing: false,
                    },
                ];
                self.header_Name = self.header1;
            },
        }
    };
    /*==================================================================== END export default  ========================================================================================*/
    </script>
    <!-- ================================================================= END SCRIPT  ============================================================================================== -->
    