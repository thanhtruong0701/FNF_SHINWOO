<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
    <v-container fluid class="pa-0" v-resize="onResize">  
        <v-row no-gutters class=" pl-2 pt-2"> 
            <v-col v-show="showLeft"  :cols="leftCols"  class="pa-1">
                 <v-row  no-gutters  class="pb-2"> 
                    <v-col cols="12" >  
                        <v-card >  
                            <v-row  no-gutters class="pl-3 pr-3 pb-3">   
                                <v-col cols="12"  >
                                    <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-value="PK" item-text="TEXT" @change="onChangeCompany"/>
                                </v-col>
                            </v-row> 
                            <v-row  no-gutters class="pl-3 pr-3 pb-3">   
                                <v-col cols="12"  >
                                    <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                                </v-col>
                            </v-row> 
                            <v-row  no-gutters class="pl-3 pr-3 pb-3">   
                                <v-col cols="12">
                                    <BaseInput outlined :label="$t('contact_no')" v-model="txtContract_No" />
                                </v-col>
                            </v-row>
                            <v-row  no-gutters class="pl-3 pb-3">  
                                <v-col cols="4"  class="pl-1 " >  
                                    <BaseDatePicker outlined v-model="from_date" :label="$t('from_date')" start></BaseDatePicker>
                                </v-col>  
                                <v-col cols="4"  class="pl-1" >  
                                    <BaseDatePicker outlined v-model="to_date" :label="$t('to_date')" default></BaseDatePicker>
                                </v-col> 
                                <v-col cols="4" class="pl-5">
                                     <div class="d-flex justify-end">
                                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch()" :disabled="isProcessing" />
                                    </div>
                                </v-col>
                            </v-row>  
                        </v-card>
                    </v-col>
                 </v-row>
                 <v-row> 
                     <DataGridView
                        ref="grdDataLeft"
                        :max_height="limitHeight"
                        :header="[
                            {
                                dataField: 'LOAN_NO',
                                caption: this.$t('contract_no'),
                                allowEditing: false
                            },
                            {
                                dataField: 'CCY',
                                caption: this.$t('ccy'),
                                allowEditing: false
                            },
                            {
                                dataField: 'LOAN_AMT',
                                caption: this.$t('amount'),
                                dataType: 'number',
                                formatFloat: 0,
                                allowEditing: false,
                            },
                            {
                                dataField: 'CONTRACT_DATE',
                                caption: this.$t('contract_date'),
                                dataType: 'date',
                                allowEditing: false,
                            }
                        ]" 
                        sel_procedure="AC_SEL_6027010_SEARCH"
                        select_mode="MultipleHideBox"
                        :auto_load="false"
                        :filter_paras="[
                            this.selectedCompany,
                            this.lstBizPlace,
                            this.from_date,
                            this.to_date,
                            this.txtContract_No,
                        ]"
                        @cellClickData="onCellClickGridLeft"
                        @is_process="isProcessing = $event"
                    />
                 </v-row>
            </v-col>
            <v-col :cols="12 - leftCols" class="pl-5">
                <v-card class="pa-0">
                    <v-row  no-gutters  class="pb-2">
                        <v-col cols="12">
                            <v-row dense>
                                <v-col cols="1" align="left">
                                    <BaseButton :icon_type="btnIconType" :disabled="isProcessing" btn_type='icon' @onclick="toggleLeft" />
                                </v-col>
                                <v-col cols="11" align="right">
                                    <div class="d-flex justify-end">
                                        <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButton('btnAddNew')" :disabled="isProcessing" />
                                        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('btnSave')" :disabled="isProcessing" />
                                        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('btnDelete')" :disabled="isProcessing" />
                                    </div>
                                </v-col>
                            </v-row>  
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="10" class="pl-3" >
                                    <BaseSelect outlined :label="$t('company')" v-model="mstData.TCO_COMPANY_PK" :lstData="companyList" item-value="PK" item-text="TEXT" />
                                </v-col>
                            </v-row> 
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="10" class="pl-3" >
                                    <BaseSelect outlined :label="$t('biz_place')" v-model="mstData.TCO_BUSPLACE_PK" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                                </v-col>
                            </v-row> 
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="6" class="pl-3">
                                    <BaseInput outlined :label="$t('contract_no')" v-model="mstData.LOAN_NO" />
                                </v-col>
                                <v-col cols="4" class="pl-3">
                                    <v-row align="center" justify="space-between" no-gutters>
                                        <v-col md="6">
                                            <BaseDatePicker outlined :label="$t('contract_date')" v-model="mstData.CONTRACT_DATE" default></BaseDatePicker>
                                        </v-col>
                                        <v-col md="6"  class="pl-5">
                                            <BaseDatePicker outlined :label="$t('agreement_date')" v-model="mstData.AGREEMENT_DATE" default></BaseDatePicker>
                                        </v-col>
                                    </v-row>
                                </v-col>
                            </v-row> 
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="10" class="pl-3" >
                                     <BaseInput outlined :label="$t('loan_title')" v-model="mstData.LOAN_NAME" />
                                </v-col>
                            </v-row> 
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="10" class="pl-3" >
                                    <BaseInput outlined :label="$t('bank_id')" v-model="mstData.BANK_NAME" @dblClick="onClick('BANK_ID')"> 
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onClick('BANK_ID')">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_bank') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onClearBank">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                            </v-row> 
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="6" class="pl-3" >
                                    <BaseSelect outlined :label="$t('type')" v-model="mstData.LOAN_TYPE" :lstData="typeLoanList" item-text="NAME" item-value="CODE" :prepend-inner-icon="btnIcon" @click:prepend-inner="commcodeDialog('LM0001', 'typeLoanList')" />
                                </v-col>
                                <v-col cols="4" class="pl-3">
                                    <v-row align="center" justify="space-between" no-gutters>
                                        <BaseDatePicker outlined :label="$t('maturity_date')" v-model="mstData.MATURITY_DATE" default ></BaseDatePicker>
                                    </v-row>
                                </v-col>
                            </v-row>
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="4" class="pl-3">
                                    <BaseInput outlined :label="$t('account_no')" v-model="mstData.ACCOUNT_NUMBER" />
                                </v-col>
                                 <v-col cols="8" class="pl-3 pr-5">
                                    <BaseInput outlined :label="$t('other_partner_account_name')" v-model="mstData.PARTNER_ACCOUNT_NAME" />
                                </v-col>
                            </v-row>  
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="4" class="pl-3">
                                    <BaseInput outlined :label="$t('interest_rate')" v-model="mstData.INTEREST_RATE" />
                                </v-col> 
                                <v-col cols="4" class="pl-3"></v-col>
                                <v-col cols="4" class="pl-3 pr-5">
                                    <BaseInput outlined :label="$t('agreed_amt')" v-model="mstData.LOAN_AMT" precision="0" number/>
                                </v-col>
                            </v-row>  
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="4" class="pl-3">
                                    <BaseInput outlined :label="$t('interest_paid')" v-model="mstData.INTEREST_OPTION_PAID" />  
                                </v-col> 
                                <v-col cols="4" class="pl-3">
                                    <BaseSelect outlined :label="$t('interest_calc_base')" v-model="mstData.INTEREST_CAL_BASE" :lstData="interestClacBaseList" item-text="NAME" item-value="CODE" :prepend-inner-icon="btnIcon" @click:prepend-inner="commcodeDialog('LM0006', 'interestClacBaseList')" />
                                </v-col>
                                <v-col cols="4" class="pl-3 pr-5">
                                    <BaseInput outlined :label="$t('exchange_rate')" v-model="mstData.TR_RATE" precision="0" number/>
                                </v-col>
                            </v-row> 
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="4" class="pl-3">
                                    <BaseSelect outlined :label="$t('interest_type')" v-model="mstData.INTEREST_TYPE" :lstData="interestTypeList" item-text="NAME" item-value="CODE" :prepend-inner-icon="btnIcon" @click:prepend-inner="commcodeDialog('LM0002', 'interestTypeList')" />
                                </v-col> 
                                <v-col cols="4" class="pl-3">
                                    <BaseSelect outlined :label="$t('interest_payment_method')" v-model="mstData.INTEREST_PAY_METHOD" :lstData="interestPayMethodList" item-text="NAME" item-value="CODE" :prepend-inner-icon="btnIcon" @click:prepend-inner="commcodeDialog('LM0007', 'interestPayMethodList')" />
                                </v-col>
                                <v-col cols="4" class="pl-3 pr-5">
                                    <BaseSelect outlined :label="$t('ccy')" v-model="mstData.CCY" :lstData="ccyList" item-text="NAME" item-value="CODE" :prepend-inner-icon="btnIcon" @click:prepend-inner="commcodeDialog('ACAB0110', 'ccyList')" />
                                </v-col>
                            </v-row> 
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="4" class="pl-3">
                                    <BaseSelect :outlined="true" null  :label="$t('loan_method')" v-model="mstData.INTEREST_METHOD" :lstData="interestMethodList" item-text="NAME" item-value="CODE" :prepend-inner-icon="btnIcon" @click:prepend-inner="commcodeDialog('LM0008', 'interestMethodList')" />
                                </v-col> 
                                <v-col cols="4" class="pl-3">
                                    <BaseSelect outlined :label="$t('repayment_schedule')" v-model="mstData.REPAY_SCHEDULE" :lstData="repaySheduleList" item-text="NAME" item-value="CODE" :prepend-inner-icon="btnIcon" @click:prepend-inner="commcodeDialog('LM0004', 'repaySheduleList')" />
                                </v-col>
                                <v-col cols="4" class="pl-3 pr-5">
                                    <BaseSelect outlined :label="$t('repayment_ccy')" v-model="mstData.REPAY_CURRENCY" :lstData="repayCurrencyList" item-text="NAME" item-value="CODE" :prepend-inner-icon="btnIcon" @click:prepend-inner="commcodeDialog('ACAB0110', 'repayCurrencyList')" />
                                </v-col>
                            </v-row>
                            <v-row no-gutters class="pl-5 pb-2">
                                <v-col cols="4" class="pl-3">
                                    <BaseSelect outlined :label="$t('period')" v-model="mstData.INTEREST_PERIOD" :lstData="periodTypeList" item-text="NAME" item-value="CODE" :prepend-inner-icon="btnIcon" @click:prepend-inner="commcodeDialog('LM0005', 'periodTypeList')" />
                                </v-col> 
                                <v-col cols="4" class="pl-3">
                                    <BaseSelect outlined :label="$t('use_yn')" v-model="mstData.USE_YN" :lstData="useYNList" item-text="NAME" item-value="CODE" :prepend-inner-icon="btnIcon" @click:prepend-inner="commcodeDialog('LM0009', 'useYNList')" />
                                </v-col>
                                <v-col cols="4" class="pl-3 pr-5">
                                    <BaseSelect outlined :label="$t('guarantee_yn')" v-model="mstData.GUARANTEE_YN" :lstData="guaranteeList" item-text="NAME" item-value="CODE" :prepend-inner-icon="btnIcon" @click:prepend-inner="commcodeDialog('LM0009', 'guaranteeList')" />
                                </v-col> 
                            </v-row>
                            <v-row no-gutters class="pl-5 pb-2"> 
                                <v-col cols="8" class="pl-3" >
                                    <BaseInput outlined :label="$t('creditor')" v-model="mstData.SUPPLIER_NAME" @dblClick="onClick('SUPPLIER_ID')"> 
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onClick('SUPPLIER_ID')">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_partner') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onClearPartner">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                            </v-row> 
                        </v-col>
                    </v-row>
                </v-card>
            </v-col>
        </v-row>    
        <alert-dialog ref="alertDialog" ></alert-dialog>  
        <bank-dialog ref="bankDialog" @returnBankInfo="mappingBank" :company="selectedCompany"></bank-dialog>
        <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :AcntType="true"></partner-dialog>
        <confirm-dialog ref="refConfirmDialog"  @onConfirm="confirmMaster"></confirm-dialog>
        <CommCodeModify ref="commcodemodify" :tco_company_pk="selectedCompany" :parent_code="parentCodeModify" @callback="commcodeCallback"></CommCodeModify>
    </v-container>   
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>  
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import ConfirmDialog                    from "@/components/dialog/ConfirmDialog";  
    import AlertDialog                      from "@/components/dialog/AlertDialog";  
    import AccountDialog                    from "@/components/dialog/AccountDialog";
    import BankDialog                       from "@/components/dialog/BankDialog";
    import CommCodeModify                   from '@/components/dialog/CommonCodeModifyDialog';
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/  
    export default 
    {
        /*############### DEFAULT #######################*/
            layout: "default",
            middleware: "user",
        /*############### components ####################*/
            components: 
            {  
                ConfirmDialog, 
                AlertDialog, 
                AccountDialog,
                BankDialog,
                CommCodeModify,
                partnerDialog: () => import("@/components/dialog/PartnerDialog"),
            },
        /*############### data ##########################*/
            data: () => 
            ({  
                //Grid left
                selectedCompany : "",
                companyList :[],
                bizPlaceList: [],
                lstBizPlace : "",
                txtContract_No : "",
                from_date : "",
                to_date  : "",

                //Grid right master
                companyList1 : [],
                mstData: {},
                mstParas:[],
                typeLoanList 			: [],
                interestClacBaseList 	: [],
                interestTypeList		: [],
                interestPayMethodList	: [],
                ccyList					: [],
                interestMethodList		: [],
                repaySheduleList		: [],
                repayCurrencyList		: [],
                periodTypeList			: [],
                useYNList				: [],
                guaranteeList			: [],
                l_TAC_LOAN_CTR_PK :0,
                multiSelectMode: false,
                action : '',
                btnIcon: "mdi-pencil-box-outline",
                parentCodeModify:null,
                objListModify: null,
                //btnIconType
                leftCols: 3,
                showLeft: true,
                btnIconType: "skip_prev",
                
                isPopYN: false,
            }),
        /*############### created #######################*/
            async created() 
            {  
                this.selectedCompany =
                this.user.TCO_COMPANY_PK > 0 ?
                this.user.TCO_COMPANY_PK :
                this.companyList[0].PK;
                this.getCompanyList();
                this.initPara();
                this.initMasterData();

                //TYPE
                 const self = this;

                const commoncode = await this._getCommonCode2(
                    [
                        "LM0001", // typeLoanList
                        "LM0002", // interestTypeList
                        "LM0007", // interestPayMethodList
                        "ACAB0110", // ccyList
                        "LM0008", // interestMethodList
                        "LM0004", // repaySheduleList
                        "LM0005", // periodTypeList
                        "LM0009", // useYNList
                        "LM0006", //interestClacBaseList
                    ],
                    ""
                );
                
                //this.typeLoanList           = commoncode[0];
                const result_loanList = commoncode[0];
                this.typeLoanList = result_loanList;
                if (this.typeLoanList.length > 0) {
                    this.typeLoanList.forEach((e) => {
                        if (e.DEF_YN == "Y") {
                           this.mstData.LOAN_TYPE = e.CODE;
                        }
                    });
                }
                // this.interestTypeList   = commoncode[1];
                const result_interestTypeList = commoncode[1];
                this.interestTypeList = result_interestTypeList;
                if (this.interestTypeList.length > 0) {
                    this.interestTypeList.forEach((e) => {
                        if (e.DEF_YN == "Y") {
                           this.mstData.INTEREST_TYPE = e.CODE;
                        }
                    });
                }
               // this.interestClacBaseList   = commoncode[8];
                const result_interestClacBaseList = commoncode[8];
                this.interestClacBaseList = result_interestClacBaseList;
                if (this.interestClacBaseList.length > 0) {
                    this.interestClacBaseList.forEach((e) => {
                        if (e.DEF_YN == "Y") {
                           this.mstData.INTEREST_CAL_BASE = e.CODE;
                        }
                    });
                }
                //this.interestPayMethodList  = commoncode[2];
                const result_interestPayMethodList = commoncode[2];
                this.interestPayMethodList = result_interestPayMethodList;
                if (this.interestPayMethodList.length > 0) {
                    this.interestPayMethodList.forEach((e) => {
                        if (e.DEF_YN == "Y") {
                           this.mstData.INTEREST_PAY_METHOD = e.CODE;
                        }
                    });
                }
                //this.ccyList                = commoncode[3];
                //this.repayCurrencyList      = commoncode[3];
                const result_ccyList = commoncode[3];
                this.ccyList           = result_ccyList;
                this.repayCurrencyList = result_ccyList;
                if (this.ccyList.length > 0) {
                    this.ccyList.forEach((e) => {
                        if (e.DEF_YN == "Y") {
                           this.mstData.CCY = e.CODE;
                           this.mstData.REPAY_CURRENCY = e.CODE;
                        }
                    });
                }
                //this.interestMethodList     = commoncode[4];
                const result_interestMethodList = commoncode[4];
                this.interestMethodList = result_interestMethodList;
                if (this.interestMethodList.length > 0) {
                    this.interestMethodList.forEach((e) => {
                        if (e.DEF_YN == "Y") {
                           this.mstData.INTEREST_METHOD = e.CODE;
                        }
                    });
                }
                //this.repaySheduleList       = commoncode[5];
                const result_repaySheduleList = commoncode[5];
                this.repaySheduleList = result_repaySheduleList;
                if (this.repaySheduleList.length > 0) {
                    this.repaySheduleList.forEach((e) => {
                        if (e.DEF_YN == "Y") {
                           this.mstData.REPAY_SCHEDULE = e.CODE;
                        }
                    });
                }
                //this.periodTypeList         = commoncode[6];
                const result_periodTypeList = commoncode[6];
                this.periodTypeList = result_periodTypeList;
                if (this.periodTypeList.length > 0) {
                    this.periodTypeList.forEach((e) => {
                        if (e.DEF_YN == "Y") {
                           this.mstData.INTEREST_PERIOD = e.CODE;
                        }
                    });
                }
               // this.useYNList              = commoncode[7];
               // this.guaranteeList          = commoncode[7];
                const result_useYNList = commoncode[7];
                this.useYNList      = result_useYNList;
                this.guaranteeList  = result_useYNList;
                if (this.useYNList.length > 0) {
                    this.useYNList.forEach((e) => {
                        if (e.DEF_YN == "Y") {
                           this.mstData.USE_YN = e.CODE;  
                           this.mstData.GUARANTEE_YN = e.CODE;  
                        }
                    });
                }
            },
        /*############### watch ######################*/
            watch:
            {
                async "mstData.TCO_COMPANY_PK"(val) {
                    this.getBizPlace();
                },
            },
        /*############### computed ######################*/
            computed:
            {  
                user() { return this.$store.getters["auth/user"] },
                limitHeight() { return this.windowHeight - 330},  
            },
        /*############### mounted #######################*/
            mounted() 
            {    
                this.selectedCompany = this.user.TCO_COMPANY_PK; 
                //this.mstData.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK; 
            }, 
        /*############### methods #######################*/
            methods: 
            {   
                toggleLeft() {
                    this.showLeft = this.showLeft ? false : true;
                    this.leftCols = !this.showLeft ? 0 : 3;
                    this.btnIconType = !this.showLeft ? "skip_next" : "skip_prev";
                },
                async onSearch()
                { 
                    this.$refs.grdDataLeft.loadData();
                },  
                onClearPL() {
                   this.mstData.PL_CD = '';
                   this.mstData.TAC_ABPL_PK = '';
                },
                async onClickButton(obj){
                    switch(obj){
                        case 'btnAddNew':
                            this.initMasterData();
                        break;
                        case 'btnSave':
                            console.log('tesstttt');
                            if (this.mstData._rowstatus != "i" && this.mstData._rowstatus != "d") {
                                    this.mstData._rowstatus = "u";
                                }
                                const dso = {
                                    type: "control",
                                    selpro: "AC_SEL_6027010_01",
                                    updpro: "AC_UPD_6027010_01",
                                    para: [this.mstData.PK],
                                    elname: this.mstParas,
                                    data: this.mstData,
                                };
                            let row = await this._dsoCall(dso, "update", true);
                                console.log('row');
                                console.log(row);
                            if (row) {
                                this.showNotification("success", this.$t("Save_success"), "");
                                this.mstData = {
                                    ...row,
                                };
                                console.log(this.mstData);
                                await this.$refs.grdDataLeft.loadData();
                            }
                        break;
                        case'btnDelete':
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
                    }
                },
                async confirmMaster() {
                    if(this.action == "delete") {
                            this.mstData._rowstatus = "d";
                        const dso = {
                                type: "control",
                                selpro: "AC_SEL_6027010_01",
                                updpro: "AC_UPD_6027010_01",
                                para: [this.mstData.PK],
                                elname: this.mstParas,
                                data: this.mstData,
                        };
                        let row = await this._dsoCall(dso, "update", false);
                        this.initMasterData();
                        await this.$refs.grdDataLeft.loadData();
                        
                    } 
                },
                async onCellClickGridLeft(item) {
                    await this.searchMaster(item.PK);
                    this.l_TAC_LOAN_CTR_PK = item.PK;
                },
                async searchMaster(p_loan_ctr_pk) {
                    const dso = {
                        type: "control",
                        selpro: "AC_SEL_6027010_01",
                        para: [p_loan_ctr_pk],
                    };
                    let row = await this._dsoCall(dso, "select", false);
                        if (row) {
                            this.mstData = { ...row };
                        }
                },
                 /*-------mappingPartner ---------------*/
                mappingPartner(item) {
                    this.mstData.SUPPLIER_NAME = item.PARTNER_ID + ' - ' + item.PARTNER_NAME;
                    this.mstData.SUPPLIER_ID = item.PARTNER_ID;
                    this.mstData.SUPPLIER_NM = item.PARTNER_NAME;
                    this.mstData.SUPPLIER_PK = item.PK;
                },
                onClearPartner() {
                   this.mstData.SUPPLIER_NAME = '';
                   this.mstData.SUPPLIER_ID = '';
                   this.mstData.SUPPLIER_NM = '';
                   this.mstData.SUPPLIER_PK = '';
                },
                mappingBank(item) {
                   //console.log(item);
                    this.mstData.TAC_ABDEPOMT_PK        = item.PK;
                    this.mstData.TCO_BUSPARTNER_PK      = item.TCO_BUSPARTNER_PK;
                    this.mstData.PARTNER_ACCOUNT_NAME   = item.BANK_ID;
                    this.mstData.ACCOUNT_NUMBER         = item.ACCOUNT_NO;
                    this.mstData.BANK_ID                = item.BANK_ID.substring(1,3);
                    this.mstData.BANK_NAME              = item.BANK_ID.substring(1,3) + ' - ' +item.BANK_NAME;
                },
                onClearBank(){
                    this.mstData.TCO_BUSPARTNER_PK  = "";
                    this.mstData.BANK_ID            = "";
                    this.mstData.BANK_NAME          = "";
                },
                commcodeDialog(parent, objList){
                    this.parentCodeModify =  parent;
                    this.objListModify = objList;
                    this.$refs.commcodemodify.dialogIsShow = true;
                },
                async commcodeCallback(data, flagModify){
                    if(flagModify) {
                    this[this.objListModify] =  await this._getCommonCode(this.parentCodeModify, this.selectedCompany);
                    }
                },
                onClick(obj) {
                    if (this.isPopYN) {
                        return;
                    }
                    switch (obj) {
                        case "BANK_ID":
                            this.$refs.bankDialog.dialogIsShow = true;
                        break;
                        case "SUPPLIER_ID":
                            this.$refs.partnerDialog.dialogIsShow = true;
                        break;
                    }   
                },
                async onChangeCompany(){
                    this.bizPlaceList = [];
                    const dso_bizplace_list = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_v2',
                        para: [this.selectedCompany, this.user.PK]
                    }
                    this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false, 'acntStyle')
                    if (this.bizPlaceList.length > 0) {
                        this.lstBizPlace = this.bizPlaceList[0].PK;
                    }
                },
                async getBizPlace() {
                    this.bizPlaceList = [];
                    const dso_bizplace_list = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_v2',
                        para: [this.mstData.TCO_COMPANY_PK, this.user.PK]
                    }
                    this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false, 'acntStyle')
                    if (this.bizPlaceList.length > 0) {
                        this.mstData.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;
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
                        this.companyList1 = result; 
                        this.selectedCompany = this.companyList[0].PK;
                    } else {
                        this.companyList = [];  
                        this.companyList1 = []; 
                        this.selectedCompany = "";
                    }
                },
                //Master
                initPara() {
                    this.mstParas = [
                        "_rowstatus",				
                        "PK",
                        "TCO_COMPANY_PK",
                        "TCO_BUSPLACE_PK",
                        "LOAN_NO",
                        "CONTRACT_DATE",
                        "AGREEMENT_DATE",
                        "LOAN_NAME",
                        "TCO_BUSPARTNER_PK",
                        "LOAN_TYPE",
                        "ACCOUNT_NUMBER",
                        "MATURITY_DATE",
                        "INTEREST_RATE",
                        "PARTNER_ACCOUNT_NAME",
                        "LOAN_AMT",
                        "INTEREST_OPTION_PAID",
                        "INTEREST_CAL_BASE",
                        "TR_RATE",
                        "INTEREST_TYPE",
                        "INTEREST_PAY_METHOD",
                        "CCY",
                        "INTEREST_METHOD",
                        "REPAY_SCHEDULE",
                        "REPAY_CURRENCY",
                        "INTEREST_PERIOD",
                        "USE_YN",
                        "GUARANTEE_YN",
                        "SUPPLIER_ID",
                        "SUPPLIER_NM",
                        "SUPPLIER_PK",
                        "TAC_ABDEPOMT_PK"
                    ];
                },
                initMasterData() {
                    this.mstData = {
                        _rowstatus: "i",
                        PK: "",
                        TCO_COMPANY_PK: this.mstData.TCO_COMPANY_PK,
                        TCO_BUSPLACE_PK: this.mstData.TCO_BUSPLACE_PK,
                        LOAN_NO: "",
                        CONTRACT_DATE: this.mstData.CONTRACT_DATE,
                        AGREEMENT_DATE: this.mstData.AGREEMENT_DATE,
                        LOAN_NAME: "",
                        PARTNER_ID: "",
                        PARTNER_NAME: "",
                        TCO_BUSPARTNER_PK: "",
                        LOAN_TYPE: this.mstData.LOAN_TYPE,
                        ACCOUNT_NUMBER: "",
                        MATURITY_DATE: this.mstData.MATURITY_DATE,
                        INTEREST_RATE: "",
                        PARTNER_ACCOUNT_NAME: "",
                        LOAN_AMT: "0",
                        INTEREST_OPTION_PAID: "",
                        INTEREST_CAL_BASE: this.mstData.INTEREST_CAL_BASE,
                        TR_RATE: "0",
                        INTEREST_TYPE: this.mstData.INTEREST_TYPE,
                        INTEREST_PAY_METHOD: this.mstData.INTEREST_PAY_METHOD,
                        CCY: this.mstData.CCY,
                        INTEREST_METHOD: this.mstData.INTEREST_METHOD,
                        REPAY_SCHEDULE: this.mstData.REPAY_SCHEDULE,
                        REPAY_CURRENCY: this.mstData.REPAY_CURRENCY,
                        INTEREST_PERIOD: this.mstData.INTEREST_PERIOD,
                        USE_YN: this.mstData.USE_YN,
                        GUARANTEE_YN: this.mstData.GUARANTEE_YN,
                        SUPPLIER_ID: "",
                        SUPPLIER_NM: "",
                        SUPPLIER_PK: "",
                        TAC_ABDEPOMT_PK: "",
                };
            },
        } 
    };
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
