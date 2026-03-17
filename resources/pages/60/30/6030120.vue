<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <div class="d-flex">
        <v-card class=" justify-center justify-space-between">
            <v-row no-gutters>
                <v-col />
                <v-spacer></v-spacer>
                <v-col cols="4">
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('SEARCH')" :disabled="isProcessing" />
                        <BaseButton icon_type="process" :btn_text="$t('process1')" @onclick="onClick('PROCESS_TYPE1')" :disabled="isProcessing" />
                        <BaseButton icon_type="process" :btn_text="$t('process2')" @onclick="onClick('PROCESS_TYPE2')" :disabled="isProcessing" />
                        <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClick('CANCEL')" :disabled="isProcessing" />
                        <!-- <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClick('EXCEL')" :disabled="isProcessing" /> -->
                    </div>
                </v-col>
            </v-row>
            <v-row dense class="pl-3">
                <v-col cols="3">
                    <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT" item-value="PK" />
                </v-col>
                <v-col cols="3">
                    <BaseSelect :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace" item-text="TEXT" item-value="PK" />
                </v-col>
                <v-col cols="3">
                    <BaseInput ref="txtAccountCode" :label="$t('account_name')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountName" @dblClick="openAccountDialog" @keyPressEnter="onClick">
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
            </v-row>
            <v-row dense class="pl-3">
                <v-col cols="1">
                    <BaseSelect :label="$t('process_type')" v-model="selProcess" :lstData="cboProcess" item-text="NAME" item-value="CODE" />
                </v-col>
                <v-col cols="1">
                    <BaseSelect v-model="selProcess2" :lstData="cboProcess2" item-text="NAME" item-value="CODE" />
                </v-col>
                <v-col cols="1">
                    <BaseDatePicker :label="$t('month_process')" v-model="dtMonthProcess" month default />
                </v-col>
                <v-col cols="1">
                    <BaseDatePicker :label="$t('trans_date')" v-model="dtTransDate" end />
                </v-col>
                <v-col cols="2">
                    <BaseSelect :label="$t('booking_ccy')" v-model="selBooksCcy" :lstData="cboBooksCcy" item-text="NAME" item-value="CODE" />
                </v-col>
                <v-col cols="1">
                    <BaseInput :label="$t('book_rate')" v-model="txtBooksRate" number :precision="'2'" />
                </v-col>
                <v-col cols="2">
                    <BaseSelect :label="$t('trans_ccy')" v-model="selTransCcy" :lstData="cboTransCcy" item-text="NAME" item-value="CODE" />
                </v-col>
                <v-col cols="1">
                    <BaseInput :label="$t('trans_rate')" v-model="txtTransRate" number :precision="'2'" />
                </v-col>

                <v-col cols="1">
                    <BaseSelect :label="$t('amount_type')" v-model="selAmt" :lstData="cboAmt" item-text="NAME" item-value="CODE" />
                </v-col>
            </v-row>
        </v-card>
    </div>
    <div class="d-flex">
        <v-row dense>
            <v-col cols="12" class="pa-2">
                <BaseGridView ref="grdData" :editable="false" :max_height="grdHeight" :header="grdHeader" :sel_procedure="grdProcSel" :filter_paras="grdParasSel" />
            </v-col>
        </v-row>
    </div>
    <!--===[B][include component tag]===-->
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount" :acc_type="'pos'" />
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <!--===[E][include component tag]===-->
</v-container>
<!--===[E][layout]===-->
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
import AccountDialog from "@/components/dialog/AccountDialog"
import AccountSlipDialog from "@/components/dialog/AccountSlipDialog";
/*===[E][import components address]==================*/
export default {
    /*===[B][components]===================*/
    components: {
        AccountDialog,
        AccountSlipDialog,
    },
    /*===[B][data]=========================*/
    data: () =>
        ({
            selCompany: "",
            cboCompany: [],
            selBizPlace: "",
            cboBizPlace: [],
            selTransCcy: "",
            cboTransCcy: [],
            selBooksCcy: "",
            cboBooksCcy: [],
            dtMonthProcess: "",
            dtTransDate: "",
            txtAccountName: "",
            currentSeq: null,
            seqArray: [],
            txtBooksRate: 1,
            txtTransRate: 1,
            txtBookCcy: "",
            exchangeRateList: [],
            cboAmt: [{
                CODE: "0",
                NAME: ">0"
            }, {
                CODE: "1",
                NAME: "<0"
            }, {
                CODE: "2",
                NAME: "<>0"
            }],
            selAmt: "0",
            cboProcess: [{
                CODE: "0",
                NAME: ">0"
            }, ],
            selProcess: "1",
            cboProcess2: [{
                CODE: "M",
                NAME: "Month"
            }, {
                CODE: "D",
                NAME: "Day"
            }, {
                CODE: "Y",
                NAME: "Year"
            }],
            selProcess2: "M",
        }),
    /*===[B][created]======================*/
    async created() {
        this.getCommonCode("COMPANY");
        this.initControl();
    },
    /*===[B][watch]========================*/
    watch: {
        selCompany(val) {
            if (val) {
                this.getCommonCode("BIZ_SEARCH");
            }
        },
        dtMonthProcess(val) {
            if (val) {
                this.dtTransDate = this._endMonth(val, 'YYYYMMDD');
            }
        },
        async selTransCcy(val) {
            if (val) {
                this.txtTransRate = await this.getRate(val);
            }
        },
        async selBooksCcy(val) {
            if (val) {
                this.txtBooksRate = await this.getRate(val);
            }
        },
        async dtTransDate(val) {
            if (val) {
                this.exchangeRateList = await this._getExChangRateList(this.selCompany, val);
                this.txtTransRate = await this.getRate(this.selTransCcy);
                this.txtBooksRate = await this.getRate(this.selBooksCcy);
            }
        }
    },
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        parentHeight() {
            return 0;
        },
        initHeight() {
            let _initHeight = this._calculateHeight(this.formContainerHeight, 80);
            return _initHeight
        },
        grdHeight() {
            return this.initHeight;
        },
        grdProcSel() {
            const _grdProcSel = 'AC_SEL_6030120_01_NC';
            return _grdProcSel;
        },
        grdParasSel() {
            const _grdParasSel = [this.selCompany, this.selBizPlace, this.selProcess2, this.dtMonthProcess, this.txtAccountPK, this.selAmt];
            return _grdParasSel;
        },
        grdHeader() {
            let _grdHeader = [{
                dataField: 'PK',
                caption: this.$t('seq'),
                allowEditing: false,
                width: '100'
            }, {
                dataField: 'VOUCHERNO',
                caption: this.$t('voucher_no'),
                allowEditing: false,
                width: '250'
            }, {
                dataField: 'TR_DATE',
                caption: this.$t('trans_date'),
                allowEditing: false,
                type: "date",
                width: '200'
            }, {
                dataField: 'TRANS_INFO',
                caption: this.$t('transaction'),
                allowEditing: false,
                width: '250'
            }, {
                dataField: 'DEBIT_INFO',
                caption: this.$t('debit_account'),
                allowEditing: false,
                width: '250'
            }, {
                dataField: 'CREDIT_INFO',
                caption: this.$t('credit_account'),
                allowEditing: false,
                width: '250'
            }, {
                dataField: 'TR_BOOKAMT',
                caption: this.$t('amount'),
                allowEditing: false,
                type: "number",
                width: '300'
            }];
            return _grdHeader;
        }
    },
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        /*===[B][initControl]==============*/
        async initControl() {
            await this.getCommonCode("BIZ_SEARCH");
            await this.getCommonCode("BOOK_INFO");
            await this.getCommonCode("CCY");
            await this.getCommonCode("TYPE_EXCHANGE")
            this.cboProcess2 = [{
                CODE: "M",
                NAME: this.$t("Month")
            }, {
                CODE: "D",
                NAME: this.$t("Day")
            }, {
                CODE: "Y",
                NAME: this.$t("Year")
            }];
        },
        async getCommonCode(obj, type = '') {
            var Param = [];
            var dso = {};
            switch (obj) {
                case "COMPANY":
                    dso = {
                        type: "list",
                        selpro: "SYS_SEL_LIST_COMPANY_BY_USER",
                        para: [this.user.PK]
                    };
                    break;
                case "BIZ_SEARCH":
                    dso = {
                        type: "list",
                        selpro: "SYS_SEL_BIZ_PLACE_V2",
                        para: [this.selCompany, this.user.PK]
                    };
                    break;
                case "BOOK_INFO":
                    Param = "ACBG0040";
                    break;
                case "CCY":
                    Param = "ACAB0110";
                    break;
                case "TYPE_EXCHANGE":
                    Param = "EACBK046";
                    break;
            }
            var _type = (obj == "COMPANY" || obj == "BIZ_SEARCH") ? 'dso' : (obj == "OPTION") ? '' : 'com';
            const result = (_type == 'dso') ? await this._dsoCall(dso, "select", false, 'acntStyle') : (_type == 'com') ? await this._getCommonCode(Param, this.sel_Company) : [];
            if (result && result.length > 0) {
                switch (obj) {
                    case "COMPANY":
                        this.cboCompany = result;
                        this.selCompany = this.cboCompany[0].PK;
                        break;
                    case "BIZ_SEARCH":
                        this.cboBizPlace = result;
                        break;
                    case "BOOK_INFO":
                        this.txtBookCcy = 'VND';
                        result.forEach(e => {
                            if (e.DEF_YN == "Y") {
                                this.txtBookCcy = e.CODE;
                                // this.cboBooksCcy.push(e);
                                // this.selBooksCcy = e.CODE;
                            }
                        });
                        break;
                    case "CCY":
                        this.cboTransCcy = [...result];
                        this.cboBooksCcy = [];
                        this.selBooksCcy = "";
                        result.forEach(e => {
                            if (this.txtBookCcy == e.CODE) {
                                this.cboBooksCcy.push(e);
                                this.selBooksCcy = e.CODE;
                            }
                        });
                        break;
                    case "TYPE_EXCHANGE":
                        this.cboProcess = [...result];
                        break;
                }
            }
        },
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            switch (_action) {
                case 'SEARCH':
                    this.$refs.grdData.loadData();
                    break;
                case 'PROCESS_TYPE1':
                    let dsoPT1 = {
                        type: "process",
                        updpro: "AC_PRO_6030120_TYPE_01",
                        para: [this.selCompany, this.selBizPlace, this.selProcess, this.selProcess2, this.dtMonthProcess, this.dtTransDate, this.txtTransRate, this.selTransCcy]
                    };
                    const resultPT1 = await this._dsoCall(dsoPT1, "process", true);
                    if (resultPT1)
                        this.onClick("SEARCH");
                    break;
                case 'PROCESS_TYPE2':
                    let dsoPT2 = {
                        type: "process",
                        updpro: "AC_PRO_6030120_TYPE_02",
                        para: [this.selCompany, this.selBizPlace, this.selProcess, this.selProcess2, this.dtMonthProcess, this.dtTransDate, this.txtTransRate, this.selTransCcy]
                    };
                    const resultPT2 = await this._dsoCall(dsoPT2, "process", true);
                    if (resultPT2)
                        this.onClick("SEARCH");
                    break;
                case 'CANCEL':
                    let dsoCPT12 = {
                        type: "process",
                        updpro: "AC_PRO_6030120_CANCEL",
                        para: [this.selCompany, this.selBizPlace, this.selProcess, this.selProcess2, this.dtMonthProcess, this.dtTransDate, this.txtTransRate, this.selTransCcy]
                    };
                    const resultCPT12 = await this._dsoCall(dsoCPT12, "process", true);
                    if (resultCPT12)
                        this.onClick("SEARCH");
                    break;
                case 'EXCEL':
                    alert('not yet make excel!');
                    break;
            }
        },
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        mappingAccount(item) {
            this.txtAccountCode = item.AC_CD;
            this.txtAccountName = item.AC_CD + " - " + item.AC_NM;
            this.txtAccountPK = item.PK;
        },
        onClearACC() {
            this.txtAccountCode = '';
            this.txtAccountName = '';
            this.txtAccountPK = '';
        },
        async getAccountCode(p_Account_CD) {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_ACCOUNT_CODE",
                para: [p_Account_CD, this.from_date.substring(0, 6), '', '', 'Y']
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result.length > 0) {
                this.txtAccountCode = result[0].AC_CD;
                this.txtAccountName = result[0].AC_CD + " - " + result[0].AC_NM;
                this.txtAccountPK = result[0].PK;
            }

        },
        async getRate(p_ccy) {
            for (let i = 0; i < this.exchangeRateList.length; i++) {
                if (this.exchangeRateList[i].CCY == p_ccy) {
                    console.log('[vng-154/dvg] > getRate > this.exchangeRateList[i].TTM_RATE:', this.exchangeRateList[i].TTM_RATE);
                    return this.exchangeRateList[i].TTM_RATE;
                }
            }
            return 1;
        }
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6045130 ]
[create][vng-154/dvg 2022.08.22 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
