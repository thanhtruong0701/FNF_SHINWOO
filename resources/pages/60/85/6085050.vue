<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class=" pl-2 pt-2">
        <v-col cols="4">
            <v-row no-gutters class="pb-2">
                <v-col cols="12">
                    <v-card>
                        <v-row no-gutters class="pt-3">
                            <v-col cols="5" class="pl-3 ">
                                <datePicker :label="$t('trans_date_from')" :defaultType="'startOfMonth'" @returnValue="dt_trans_from = $event"> </datePicker>
                            </v-col>
                            <v-col cols="5" class="pl-3 ">
                                <datePicker :label="$t('trans_date_to')" :defaultType="'today'" @returnValue="dt_trans_to = $event"> </datePicker>
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-3 pt-3 pb-3">
                            <v-col cols="10">
                                <v-text-field clearable dense hide-details :label="$t('seq')" v-model="txt_seq"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-3 pb-2">
                            <v-col cols="10">
                                <v-text-field clearable dense hide-details :label="$t('voucher_no')" v-model="txt_voucher_search"></v-text-field>
                            </v-col>
                            <v-col cols="2" class="pl-3">
                                <v-btn icon tile color="cyan darken-1" :disabled="false" @click="getLeftData()">
                                    <v-icon dark> mdi-magnify</v-icon>
                                </v-btn>
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row>
                <DxDataGrid ref="grid_data_sum" :data-source="dxg_data_left" :height="limitHeight" :onRowClick="getDetail" :onRowPrepared="onRowPrepared" :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" column-resizing-mode="widget" :hoverStateEnabled="true" :no-data-text="$t('no_data')" :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                    <DxColumn data-field="PK" :caption="$t('seq')" width="80"></DxColumn>
                    <DxColumn data-field="TR_DATE_F" :caption="$t('trans_date')" width="120"></DxColumn>
                    <DxColumn data-field="VOUCHERNO" :caption="$t('voucher_no')" width="170"></DxColumn>
                    <DxColumn data-field="BIZ_CENTER" :caption="$t('biz_center')" width="150"></DxColumn>

                    <DxEditing mode="cell" start-edit-action="Click" :allow-updating="false" />
                    <DxPaging v-if="dxg_data_left.length < 500" :page-size="dxg_data_left.length" />
                    <DxScrolling v-else mode="infinite" />
                </DxDataGrid>
            </v-row>
        </v-col>
        <v-col cols="8" class="pl-5">
            <v-row no-gutters class="pb-2">
                <v-col cols="12" class="pl-4">
                    <v-card>
                        <v-row no-gutters class="pt-3">
                            <v-col cols="3" class="pl-5">
                                <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="cbo_Company" v-model="sel_Company" @change="changeCompany"></v-select>
                            </v-col>
                            <!-- biz place-->
                            <v-col cols="3" class="pl-5">
                                <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                            </v-col>
                            <v-col cols="4" class="pl-5">
                                <v-text-field dense :readonly="true" hide-details validate-on-blur :rules="validationRule.require" :label="$t('debit_account')" v-model="txt_account_nm">
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="OnGetAccount()">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="txt_account_pk = '', txt_account_nm = '', txt_account_cd = ''">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </v-text-field>
                            </v-col>
                            <v-col cols="2" class="pl-3">
                                <div class="d-flex">
                                    <BaseButton icon_type="process" :btn_text="$t('make_slip')" @onclick="OnUpdatePrice('MAKE_SLIP')" />
                                </div>
                            </v-col>
                        </v-row>
                        <v-row dense class="pt-2">
                            <v-col cols="3" class="pl-5">
                                <datePicker :inputValue="dt_trans_date" :label="$t('trans_date')" :defaultType="'today'" @returnValue="dt_trans_date = $event"> </datePicker>
                            </v-col>
                            <v-col cols="3" class="pl-5">
                                <v-text-field clearable dense disabled hide-details :label="$t('description')" v-model="txt_description"></v-text-field>
                            </v-col>
                            <v-col cols="4" class="pl-5">
                                <v-text-field clearable dense disabled hide-details :label="$t('local_desc')" v-model="txt_description_local"></v-text-field>
                            </v-col>
                            <v-col cols="2" class="pl-3">
                                <div class="d-flex">
                                    <BaseButton icon_type="process" :btn_text="$t('cancel_slip')" @onclick="OnUpdatePrice('CANCEL_SLIP')" />
                                </div>
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pt-2 pb-3">
                            <v-col cols="3" class="pl-5">
                                <v-select dense hide-details item-value="PK" item-text="NAME" :label="$t('biz_center')" :items="bizCenterList" v-model="lstBizCenter"></v-select>
                            </v-col>
                            <v-col cols="1" class="pl-5 pt-2">
                                <v-checkbox dense hide-details class="my-0 py-0" true-value="Y" false-value="N" :label="$t('all')" v-model="checkAllYn"></v-checkbox>
                            </v-col>
                            <v-col cols="2" class="pl-5">
                                <v-text-field clearable dense hide-details :label="$t('voucher_no')" v-model="txt_voucher_no"></v-text-field>
                            </v-col>
                            <v-col cols="2" class="pl-5">
                                <v-text-field dense :readonly="true" disabled hide-details :label="$t('book_ccy')" v-model="txt_book_ccy"></v-text-field>
                            </v-col>
                            <v-col cols="3" class="pl-5">
                                <v-text-field disabled dense :readonly="true" hide-details validate-on-blur :label="$t('trans_type')" v-model="txt_trans_type_nm">
                                </v-text-field>
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row class="pl-5">
                <DataGridView ref="grdDetail" :max_height="limitHeight" :header="[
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
                        dataField: 'ITEM_UOM',
                        caption: this.$t('uom'),
                        allowEditing: false
                        },
                        {
                        dataField: 'OUTPUT_QTY',
                        caption: this.$t('qty'),
                        allowEditing: false
                        },
                        {
                        dataField: 'OUT_UPRICE',
                        caption: this.$t('uprice'),
                        allowEditing: false,
                        formatFloat: 2
                        },
                        {
                        dataField: 'OUT_TRAMT',
                        caption: this.$t('trans_amt'),
                        allowEditing: false,
                        formatFloat: 2
                        },
                        {
                        dataField: 'OUT_AMT',
                        caption: this.$t('book_amt'),
                        allowEditing: false,
                        formatFloat: 2
                        },
                        {
                        dataField: 'AC_CD',
                        caption: this.$t('ac_cd'),
                        allowEditing: false
                        },
                        {
                        dataField: 'AC_NM',
                        caption: this.$t('ac_nm'),
                        allowEditing: false
                        },
                        {
                        dataField: 'DEBIT_CD',
                        caption: this.$t('debit_cd'),
                        allowEditing: false
                        },
                        {
                        dataField: 'DEBIT_NAME',
                        caption: this.$t('debit_name'),
                        allowEditing: false
                        },
                        {
                        dataField: 'DESCRIPTION',
                        caption: this.$t('description'),
                        allowEditing: false
                        },
                        {
                        dataField: 'DESCRIPTION_LOCAL',
                        caption: this.$t('description_local'),
                        allowEditing: false
                        },
                        {
                        dataField: 'WH_NAME',
                        caption: this.$t('wh_name'),
                        allowEditing: false
                        },
                        {
                        dataField: 'PL_CD',
                        caption: this.$t('pl_cd'),
                        allowEditing: false
                        },
                        {
                        dataField: 'PL_NM',
                        caption: this.$t('pl_nm'),
                        allowEditing: false
                        }
                    ]" sel_procedure="AC_SEL_6085050_DETAIL" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
                        this.txt_seq_left
                    ]" @is_process="isProcessing = $event" />
            </v-row>
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <dynamic-dialog ref="refItem" :companyPK="Number(sel_Company)" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="callBackACCDialog"></dynamic-dialog>
    <confirm-dialog ref="dlg_MakeSlip" @onConfirm="On_CallBack_Data(...arguments, 'MAKE_SLIP')"></confirm-dialog>
    <confirm-dialog ref="dlg_Cancel" @onConfirm="On_CallBack_Data(...arguments, 'CANCEL_SLIP')"></confirm-dialog>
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
import DynamicDialog from "@/components/dialog/DynamicDialog";
import AccountDialog from "@/components/dialog/AccountDialog";
import listToTree from "list-to-tree-lite"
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
        DynamicDialog,
        AccountDialog
    },
    /*############### data ##########################*/
    data: () =>
        ({
            dt_trans_from: "",
            dt_trans_to: "",
            txt_seq: "",
            txt_voucher_search: "",
            dxg_data_left: [],

            cbo_Company: [],
            sel_Company: "",
            txt_trans_type_nm: "",
            txt_trans_type_cd: "",
            txt_trans_type_pk: "",
            txt_account_nm: "",
            txt_account_cd: "",
            txt_account_pk: "",
            dt_trans_date: "",
            txt_description: "",
            txt_description_local: "",
            txt_voucher_no: "",
            txt_pl_nm: "",
            txt_pl_cd: "",
            txt_pl_pk: "",
            txt_book_ccy: "",
            dxg_data_right: [],
            checkAllYn: 'Y',
            txt_seq_left: "",

            lst_voucher_type: "XNL",

            dynamicHeader: [],
            codeLabel: "",
            nameLabel: "",
            dialogTitle: "",
            procedure: "",
            moreParas: null,
            autoSearch: false,
            action_dlg_acc: "AC1",

            lstBizPlace: "",
            bizPlaceList: [],
            lstBizCenter: "",
            bizCenterList: [],

        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                this.getTransType();
                this.getBiz()
            }
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 280
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
            } else {
                this.cbo_Company = [];
            }

            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.sel_Company, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            };

            const dso_bizcenter_list = {
                type: 'list',
                selpro: 'AC_SEL_BIZ_BY_COMPANY',
                para: [this.sel_Company]
            }
            this.bizCenterList = await this._dsoCall(dso_bizcenter_list, 'select', false); 
            if (this.bizCenterList.length > 0) {
                this.lstBizCenter = this.bizCenterList[0].PK;
            };
        },
        async changeCompany() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.sel_Company, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            } else {
                this.lstBizPlace = [];
            }
        },
        async getTransType() {
            const commoncode = await this._getCommonCode2(
                ["ACBG0040", "ACBG0130"],
                this.selectedCompany
            );
            const result_comm = commoncode[0];
            result_comm.forEach(e => {
                if (e.DEF_YN == "Y") {
                    this.txt_book_ccy = e.CODE;
                }
            });

            const result_voucher_type = commoncode[1];
            // result_voucher_type.forEach(e => { 
            //     if (e.DEF_YN == "Y") {
            //         this.lst_voucher_type = e.CODE; 
            //     }
            // });

            const dso = {
                type: "list",
                selpro: "AC_SEL_TRANS_TYPE",
                para: [this.sel_Company]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                result.forEach(item => {
                    if (item.CODE == 'Y010') {
                        this.txt_trans_type_cd = item.CODE;
                        this.txt_trans_type_nm = item.NAME;
                        this.txt_trans_type_pk = item.PK;
                        this.txt_description = item.DESCRIPTION;
                        this.txt_description_local = item.DESCRIPTION_LOCAL;
                    }
                });
            } else {
                this.txt_trans_type_cd = "";
                this.txt_trans_type_nm = "";
                this.txt_trans_type_pk = "";
                this.txt_description = "";
                this.txt_description_local = "";
            }

        },
        async getBiz() {

            // const dso_BIZ = {
            //     type: "list",
            //     selpro: "AC_SEL_ABCENTER",
            //     para: [this.sel_Company]
            // };
            // const result_BIZ = await this._dsoCall(dso_BIZ, "select", false);
            // if (result_BIZ) {
            //     this.cbo_biz = result_BIZ;
            // } else {
            //     this.cbo_biz = [];
            // }
        },
        async getLeftData() {
            const dso = {
                type: 'grid',
                selpro: "AC_PRO_6085050_CONSUM",
                para: [this.lst_voucher_type, this.dt_trans_from, this.dt_trans_to, this.txt_seq, this.txt_voucher_search, this.sel_Company, this.lstBizPlace, this.lstBizCenter]
            }
            const result = await this._dsoCall(dso, 'select', false);
            if (result) {
                this.dxg_data_left = result;
            } else {
                this.dxg_data_left = [];
            }
        },
        async getDetail(e) {
            /* if(e.rowType == 'data')
             {
                 this.txt_seq_left = e.data.PK;
                 const dso = 
                 { 
                     type: 'grid',  selpro: "AC_SEL_6085050_DETAIL", 
                     para: [this.txt_seq_left] 
                 } 
                 const result = await this._dsoCall(dso, 'select', false);
                 if(result)
                 {
                     this.dxg_data_right = result;
                 }
                 else
                 {
                     this.dxg_data_right = [];
                 }
             }*/
            this.txt_seq_left = e.data.PK;
            this.dt_trans_date = e.data.TR_DATE_F;
            this.lstBizCenter =  e.data.BIZ_CENTER_PK
            this.$refs.grdDetail.loadData();
        },
        _format_amt({
            value
        }) {
            return `${this._formatNumber(value, 0)}`;
        },
        _format2_amt({
            value
        }) {
            return `${this._formatNumber(value, 2)}`;
        },
        OnGetAccount() {
            var header = [{
                    dataField: "CD",
                    caption: this.$t("acc_code")
                },
                {
                    dataField: "NM",
                    caption: this.$t("acc_name")
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy")
                },
                {
                    dataField: "L_AC_CD",
                    caption: this.$t("l_ac_cd")
                }
            ];
            this.dialogTitle = this.$t("acc_list");
            this.codeLabel = this.$t("acc_code");
            this.nameLabel = this.$t("acc_name");
            this.dynamicHeader = header;
            this.moreParas = [this.txt_trans_type_cd, 'D']
            this.procedure = "AC_SEL_ACC_DRCR_TRANS";
            this.autoSearch = false;
            this.$refs.refItem.dialogIsShow = true;
        },
        callBackACCDialog(item) {

            this.txt_account_nm = item.CD + " - " + item.NM;
            this.txt_account_cd = item.CD;
            this.txt_account_pk = item.PK;
        },
        async On_CallBack_Data(rtnMess, confirmYN, type) {
            switch (type) {
                case "MAKE_SLIP":
                    if (confirmYN == true) {
                        const dso1 = {
                            type: "process",
                            updpro: "AC_PRO_6085050_MAKESLIP", //AC_PRO_6085050_MAKESLIP
                            para: [this.sel_Company, this.dt_trans_date, this.txt_account_pk, this.txt_trans_type_pk, this.lst_voucher_type, this.checkAllYn, this.txt_voucher_no, this.txt_description, this.txt_description_local, this.txt_book_ccy, this.lstBizPlace, this.lstBizCenter]
                        };
                        const result1 = await this._dsoCall(dso1, "process", false);

                        //console.log(result1);
                        var return_msg = result1[0].RETURN_ID;
                        if (return_msg == 0) {
                            var MSG_ERR = "Fail! .";
                            this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                            return;
                        } else {
                            this.showNotification("success", this.$t(return_msg), "", 1000);
                        }
                    } else {
                        return;
                    }
                    break;
                case "CANCEL_SLIP":
                    if (confirmYN == true) {
                        this.$refs.grdDetail.Clear();
                        //this.$refs.grid_data_detail.instance.clearSelection();
                        const dso2 = {
                            type: "process",
                            updpro: "AC_PRO_6085050_CANCEL_SLIP",
                            para: [this.txt_seq_left]
                        };
                        const result2 = await this._dsoCall(dso2, "process", false);
                        var return_msg = result2[0].RETURN_ID;
                        if (return_msg == 0) {
                            var MSG_ERR = "Fail! .";
                            this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                            return;
                        } else {
                            this.showNotification("success", this.$t(return_msg), "", 1000);
                        }
                    } else {
                        return;
                    }
                    break;
            }
        },
        onRowPrepared(e) {
            if (e.rowType == "data") {
                e.rowElement.style.backgroundColor = e.data.COLOR_CD;
            } else if (e.rowType == "header") {
                e.rowElement.classList.add("primary-gradient");
            }
        },
        async OnUpdatePrice(obj) {
            switch (obj) {
                case "MAKE_SLIP":
                    this.$refs.dlg_MakeSlip.showConfirm(this.$t("do_you_want_to_make_slip"));
                    break;
                case "CANCEL_SLIP":
                    this.$refs.dlg_Cancel.showConfirm(this.$t("do_you_want_to_cancel_data"));
                    break;
            }
        },
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
