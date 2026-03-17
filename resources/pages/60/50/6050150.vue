<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col md="12" fluid class="pa-1">
            <v-card class="pa-2 py-0" outlined tile>
                <v-row no-gutters>
                    <v-col cols="12">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearch')" :disabled="isProcessing" />
                            <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClickButton('btnSearch')" :disabled="isProcessing" />
                            <BaseButton icon_type="process" :btn_text="$t('process')" @onclick="onClickButton('btnProcess')" :disabled="isProcessing" />
                            <BaseButton icon_type="process" :btn_text="$t('unprocess')" @onclick="onClickButton('btnUnProcess')" :disabled="isProcessing" />
                            <BaseButton icon_type="submit" :btn_text="$t('make_slip')" @onclick="onClickButton('btnMakeSlip')" :disabled="isProcessing" />
                            <BaseButton icon_type="cancel" :btn_text="$t('cancel_slip')" @onclick="onClickButton('btnCancelSlip')" :disabled="isProcessing" />
                        </div>
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="3" class="pl-2 pt-3"> 
                        <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-value="PK" item-text="TEXT" />
                    </v-col>
                    <!-- biz place-->
                    <v-col cols="2" class="pl-2 pt-3">
                        <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                        <!-- <v-select dense outlined :rules="validationRule.require" hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select> -->
                    </v-col>
                    <v-col cols="2" class="pl-2 pt-3">
                        <v-row align="center" justify="space-between" no-gutters>
                            <v-col md="6">
                                 <BaseDatePicker outlined v-model="from_date" :label="$t('from_date')" default></BaseDatePicker>
                            </v-col>
                            <v-col md="6" class="pl-2">
                                 <BaseDatePicker outlined v-model="to_date" :label="$t('to_date')" default></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="3" class="pl-2 pt-3">
                        <BaseInput outlined :label="$t('pl')" v-model="txt_PLCd" @dblClick="openPLDialog">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="openPLDialog">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="onClearPL">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="2" class="pl-2 pt-3">
                        <BaseCheckbox :label="$t('chk_allocation_yn')" true-value="Y" false-value="N" v-model="chkAllocateYn" />     
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <!-- Account code -->
                    <v-col cols="3" class="pl-2 pt-3"> 
                        <BaseInput ref="txtAccountCode" outlined :label="$t('account_code')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountCode" @dblClick="openAccountDialog"> 
                            <template v-slot:append>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                                </template>
                                <span>{{ $t('show_account') }}</span>
                            </v-tooltip>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                <v-icon v-on="on" :color="currentTheme" @click="onClearACC">mdi-eraser</v-icon>
                                </template>
                                <span>{{ $t('reset') }}</span>
                            </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="2" class="pl-2 pt-3">
                        <div class="d-flex">
                            <BaseInput v-model="txt_TotalAmtTrans" number precision="2" readonly /> &nbsp;
                            <BaseInput v-model="txt_TotalAmtBooks" number readonly />
                        </div>
                    </v-col>
                    <v-col cols="2" class="pl-2 pt-3" align="right">
                        <div>
                            {{$t("checked:")}} &nbsp;
                            <b style="color:red"> {{txt_rows_chk}} </b> &nbsp;
                            {{$t("rows")}} &nbsp;
                        </div>
                    </v-col>
                    <v-col cols="2" class="pl-2 pt-3">
                        <div class="d-flex">
                            <BaseInput v-model="txt_TotalAmtTrans_Chk" number precision="2" readonly /> &nbsp;
                            <BaseInput v-model="txt_TotalAmtBooks_Chk" number readonly />
                        </div>
                    </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" class="pa-1">
                        <DataGridView ref="grdMaster" 
                            :header="HeaderMaster" 
                            sel_procedure="AC_SEL_6050150_MST" 
                            upd_procedure="" 
                            select_mode="Multiple" 
                            :update_paras="[]" 
                            :filter_paras="[
                                this.selectedCompany,
                                this.lstBizPlace,
                                this.from_date,
                                this.to_date,
                                this.txt_PLPk,   
                                this.TAC_ABACCTCODE_PK,
                                this.chkAllocateYn
                            ]" 
                            :is_allow_paste="false" 
                            :max_height="limitHeight * 0.7"
                             @onSelectionChanged="OnGetPK_gridAmountInfor"
                            @setDataSource="onAfterLoad" />
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters>
        <v-col md="12" fluid class="pa-1">
            <v-card class="pa-2 py-0" outlined tile>
                <v-row align="center" justify="space-between" no-gutters>

                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" class="pa-1">
                        <v-col md="12" class="pa-1">
                            <DataGridView ref="grdDetail" 
                                :header="HeaderDTL" 
                                sel_procedure="AC_SEL_6050150_DTL" 
                                upd_procedure="" 
                                
                                select_mode="Single" 
                                :update_paras="[]" 
                                :filter_paras="[
                                    this.selectedCompany,
                                    this.lstBizPlace,
                                    this.from_date,
                                    this.to_date,
                                    this.txt_PLPk,   
                                    this.TAC_ABACCTCODE_PK
                                ]" 
                            :is_allow_paste="false" 
                            :max_height="limitHeight * 0.6" />
                        </v-col>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount"></account-dialog>
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="mappingPL" />
    <confirm-dialog ref="refConfirmDialog"  @onConfirm="confirmMaster"></confirm-dialog>
</v-container>
</template>

<script>
export default {

    layout: 'default',
    middleware: 'user',

    components: {
        DataGridView: () => import("@/components/control/DataGridView"),
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        PlUnitDialog: () => import("@/components/dialog/PlUnitDialog"),
        transactionTypeDialog: () =>
            import("@/components/dialog/TransactionTypeDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
    },

    data: () => ({
        selectedCompany: "",
        companyList: [],
        from_date: "",
        to_date: "",
        chkAllocateYn : "N",
        txt_PLNm: "",
        txt_PLCd: "",
        txt_PLPk: "",
        txtAccountCode: "",
        TAC_ABACCTCODE_PK: "",
        txt_TotalAmtTrans: "0", 
        txt_TotalAmtBooks: "0",
        txt_rows_chk     : "0",
        txt_TotalAmtTrans_Chk: "0",
        txt_TotalAmtBooks_Chk: "0",
        bizPlaceList: [],
        lstBizPlace: "",
        txtseq_str: "",
        txt_index: "",
    }),
    watch :{
        txt_PLCd(val){
            if (!val) {
                this.txt_PLPk = "";
                this.txt_PLCd = "";
            }
        },
        txtAccountCode(val) {
            if (!val) {
                this.TAC_ABACCTCODE_PK = "";
            }
        }
    },
    async created() {
        //this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
        this.companyList = await this._getCompanyByUser(this.user.PK);
        this.selectedCompany =
            this.user.TCO_COMPANY_PK > 0 ?
            this.user.TCO_COMPANY_PK :
            this.companyList[0].PK;
        const self = this;

        const commoncode = await this._getCommonCode2(
            [
                "ACBG0010",
            ],
            this.selectedCompany
        );
        this.statusList = commoncode[0];
        this.statusList.push({
            CODE: "",
            NAME: this.$t("all")
        });
        this.getBizPlaceList();

    },
    mounted() {},

    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },

        limitHeight() {
            return this.windowHeight - 420;
        },
        HeaderMaster() {
            return [{
                    dataField: "SEQ",
                    caption: this.$t("seq"),
                    allowEditing: false,
                }, 
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucher_no"),
                    allowEditing: false,
                },
                {
                    dataField: "TR_AMT",
                    caption: this.$t("trans_amt"),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                },
                {
                    dataField: "TR_BOOKAMT",
                    caption: this.$t("books_amt"),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                },
                {
                    dataField: "LC_NO",
                    caption: this.$t("lc_no"),
                    allowEditing: false, 
                },
                {
                    dataField: "SEQ_NO",
                    caption: this.$t("seq_num"),
                    allowEditing: false, 
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("acc_code"),
                    allowEditing: false,
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("acc_nm"),
                    allowEditing: false,
                },
                {
                    dataField: "REMARK2",
                    caption: this.$t("description"),
                    allowEditing: false
                },
                {
                    dataField: "ALLOCATE_YN",
                    caption: this.$t("allocate_yn"),
                    dataType:"checkbox",

                },
                {
                    dataField: "TAC_HGTRD_PK",
                    caption: this.$t("tac_hgtrd_pk"),

                }
            ];
        },
        HeaderDTL() {
            return [
                {
                    dataField: "ROWNUM",
                    caption: this.$t("no"),
                    allowEditing: false,
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                    allowEditing: false,
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    allowEditing: false,
                },
                {
                    dataField: "TR_BOOKAMT",
                    caption: this.$t("amount"),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("acc_cd"),
                    allowEditing: false
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("acc_nm"),
                    allowEditing: false
                },
                {
                    dataField: "WH_NAME",
                    caption: this.$t("wh_name"),
                    allowEditing: false
                },
                {
                    dataField: "OUT_AC_CD",
                    caption: this.$t("out_acc_cd"),
                    allowEditing: false
                },
                {
                    dataField: "OUT_AC_NM",
                    caption: this.$t("out_acc_nm"),
                    allowEditing: false
                },
                {
                    dataField: "TAC_HGTRH_PK",
                    caption: this.$t("seq"),
                    allowEditing: false
                },
                {
                    dataField: "TAC_HGTRH_PK_SLIP",
                    caption: this.$t("-"),
                    allowEditing: false
                },
                {
                    dataField: "LC",
                    caption: this.$t("lc"),
                    allowEditing: false,
                }
            ];
        }
    },

    methods: {
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        mappingAccount(item) {
            this.txtAccountCode = item.AC_CD + " " + item.AC_NM;
            this.TAC_ABACCTCODE_PK = item.PK;
        },
        onClearACC() {
            this.txtAccountCode = '';
            this.TAC_ABACCTCODE_PK =  '';
        },
        openPLDialog() {
            this.$refs.plUnitDialog.dialogIsShow = true;
        },
        mappingPL(data) {
            this.txt_PlPk = data.PK
            this.txt_PLCd = `${data.PL_CD} - ${data.PL_NM}`
        },
        onClearPL() {
            this.txt_PlPk = '';
            this.txt_PLCd = '';
        },
         async onClickButton(obj){
            switch(obj){
                case 'btnSearch':
                    this.$refs.grdMaster.loadData();
                        
                break;    
                case 'btnProcess':
                    this.action = "process";
                    if (!this.txtAccountCode) {
                        return this.showNotification( "warning",  this.$t("please_select_account_code_to_aloocate"), "",5000 );
                        return;
                    }  
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_process ?"));
                break;
                case 'btnUnProcess':
                    this.action = "unprocess";
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_process " + this.dt_month + "?"));
                break;
                case 'btnMakeSlip':
                    this.action = "makeslip";
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_make_slip?"));
                break;
                case'btnCancelSlip':
                        if(this.txtSeq =="" || this.txtSeq == undefined ||this.txtSeq == null)
                    {			
                        return this.showNotification(
                            "warning",
                            this.$t("you_must_select_one_slip"),
                            "",
                            1000
                        );
                    }else{			
                        this.action = "cancelslip";
                        this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_cancel_slip?"));
                    }
                    
                break;
                case'btnRemove':
                    this.action = "remove";
                    this.$refs.refConfirmDialog.showConfirm(this.$t("are_you_sure_you_want_to_remove_data?"));
                break;
                case'btnPrint':
                    this.onReport();
                break; 
            }
        },
        async confirmMaster() {
            if(this.action == "process") {
                const dso = {
                    type: "process",
                    updpro: "AC_PRO_6050150_PROCESS",
                    para: [
                        this.txtseq_str,
                        this.sel_Company,
                        this.lstBizPlace,
                        this.from_date,
                        this.to_date,
                        this.txt_index,
                        this.TAC_ABACCTCODE_PK,
                    ]
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result) {
                    this.showNotification("success", this.$t("process_success"), "", 10000);
                    this.onClickButton('btnSearch');
                }
            } 
            else if(this.action == "unprocess") {
                const dso1 = {
                    type: "process",
                    updpro: "AC_PRO_6050150_UNPROCESS",
                    para: [
                        this.txtseq_str,
                        this.sel_Company,
                        this.lstBizPlace,
                        this.from_date,
                        this.to_date,
                        this.txt_index,
                    ]
                };
                const result1 = await this._dsoCall(dso1, "process", false);
                if (result1) {
                    this.showNotification("success", this.$t("unprocess_success"), "", 10000);
                    this.onClickButton('btnSearch');
                }
            } else if (this.action == "makeslip") {
                const dso2 = {
                    type: "process",
                    updpro: "AC_PRO_6050150_MAKE_SLIP",
                    para: [this.sel_Company, this.lstBizPlace, this.to_date, this.user.TCO_ORG_PK]
                };
                const result2 = await this._dsoCall(dso2, "process", false);
                if (result2 && result2[0].PK > 0 ) {
                    this.showNotification(
                        "success",
                        this.$t("make_slip_sucessfull"),
                        "",
                        5000
                    );
                }
            } else if (this.action == "cancelslip") {
                const dso3 = {
                    type: "process",
                    updpro: "AC_PRO_6050150_CANCEL_SLIP",
                    para: [this.sel_Company, this.lstBizPlace, this.to_date]
                };
                const result2 = await this._dsoCall(dso3, "process", false);
                if (result2 && result2[0].STATUS ) {
                    this.showNotification(
                        "success",
                        this.$t(result2[0].STATUS),
                        "",
                        5000
                    );
                }
            } 
        },
        onAfterLoad(){
            this.txt_TotalAmtTrans = 0;
            this.txt_TotalAmtBooks = 0;
            var data = this.$refs.grdMaster.getDataSource();
            var p_total_trans = 0;
            var p_total_books = 0;
            data.forEach(element => {
                p_total_trans = p_total_trans + Number(element.TR_AMT);
                p_total_books = p_total_books + Number(element.TR_BOOKAMT);
            });
            this.txt_TotalAmtTrans = p_total_trans;
            this.txt_TotalAmtBooks = p_total_books;

            this.$refs.grdDetail.loadData();
        },
        OnGetPK_gridAmountInfor(e) { 
            this.txt_rows_chk = (this.$refs.grdMaster.getSelectRowsData().length); 
            var l_data = this.$refs.grdMaster.getSelectRowsData();
            this.txtseq_str = "";
            this.txt_index = "";
            var data = '';
            var rows = this.$refs.grdMaster.getSelectRowsData();
            var index;
            index = 0;
            var l_comma = '';
            console.log(l_data);
            var p_total_trans_chk = 0;
            var p_total_books_chk = 0;
            for( let i = 0 ; i < l_data.length; i++)
            {
                data += l_comma + rows[i].TAC_HGTRD_PK;
                index = index + 1;
                l_comma = ',';
                p_total_trans_chk = p_total_trans_chk + Number(l_data[i].TR_AMT);
                p_total_books_chk = p_total_books_chk + Number(l_data[i].TR_BOOKAMT);
            }
            data = data + ",";
            this.txtseq_str = data;
            this.txt_index = index;
            this.txt_TotalAmtTrans_Chk = p_total_trans_chk;
            this.txt_TotalAmtBooks_Chk = p_total_books_chk;
            console.log(this.txtseq_str); 
        },
        // async OnPrint() {
        //     const cbo_ReportExcel = await this._getCommonCode('ACRPT01', this.selectedCompany);
        //      var BizPlace_info    = this.bizPlaceList.find(x => x.PK == this.lstBizPlace); 
        //     var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
        //     var report_info = cbo_ReportExcel.find(x => x.CODE == "6050115");
        //     if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
        //         var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
        //         this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
        //         return;
        //     }
        //     var param = [{
        //         P_RPT_ID: report_info.VAL1,
        //         P_RPT_URL: report_info.VAL2,
        //         P_RPT_FILE: report_info.VAL3,
        //         P_COMP_ID: company_info.PARTNER_ID,
        //         P_COMP_NM: company_info.TEXT,
        //         P_COMP_TAX: company_info.TAX_CODE,
        //         P_COMP_ADD: company_info.ADDR1,
        //         P_COMPANY: this.selectedCompany,
        //         P_TCO_BUSPLACE_PK: this.lstBizPlace,
        //         P_FR_DATE: this.from_date,
        //         P_FR_TO: this.to_date,
        //         P_ITEM_CODE : this.txtItemCode,
        //         P_ACC_PK: this.TAC_ABACCTCODE_PK,
        //         P_STATUS : this.selectedStatus,
        //         P_INVOICE_NO: this.txtInvoiceNo,
        //         P_VOUCHER_NO: this.txtVoucherNo,
        //         P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1

        //     }];
        //     console.log(param);
        //     var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
        //     var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

        //     try {
        //         const result = await this.$axios.$get(url_path, {
        //             responseType: "blob",
        //             params: {
        //                 para: param
        //             }
        //         });
        //         if (result) {

        //             this._ExcelSaveAs(result, file_nm);
        //         } else {
        //             this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
        //         }
        //     } catch (e) {
        //         this.showNotification("danger", e.message, "", 4000);
        //     }
        // },
        async getBizPlaceList() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            };
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.companyList = result;
            } else {
                this.companyList = [];
            }
        }
    }
}
</script>
