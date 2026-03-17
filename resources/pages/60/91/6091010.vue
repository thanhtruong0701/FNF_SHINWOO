<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<div>
    <!--===[B][layout]===-->
    <GwGridLayout flat dense colsPerRow="1" @callBackHeight="parentHeight = $event">
        <GwGridLayout dense child colsPerRow="1" @callBackHeight="child1Height = $event" :containerHeight="((parentHeight - 50)/16*2)+5" class="d-flex flex-column align-center">
            <div colspan="5" dense :height="((parentHeight - 50)/16*2)-15" class="d-flex flex-column" justify="space-between">
                <v-sheet width="100%" :height="((parentHeight - 50)/16*2)-15" class="mx-auto">
                    <!-- show-arrows -->
                    <v-slide-group :height="((parentHeight - 50)/16*2)-15">
                        <v-slide-item v-for="(item,n) in arrTopBar" :key="n" :height="((parentHeight - 50)/16*2)-15">
                            <v-card v-model="item.value" outlined class="mx-2" :class="selectedCard&&selectedCardNm==item.value? 'white--text': ''" :color="selectedCard&&selectedCardNm==item.value? '#2D93DF': ''" :width="windowWidth/10" :height="((parentHeight - 50)/16*2)-30" @click="onActiveCard(item.value,true)">
                                <v-container fluid class="pa-1 fill-height">
                                    <v-row dense align="center" justify="space-between">
                                        <v-col lg="6" cols="6" class="text-center">
                                            <span class="font-weight-bold text-body-1">{{item.content}}</span>
                                        </v-col>
                                        <v-col lg="6" cols="6" class="text-center">
                                            <span class="font-weight-bold text-body-1">{{item.content1}}&nbsp;&nbsp;{{item.content2}}</span>
                                        </v-col>
                                    </v-row>
                                </v-container>
                            </v-card>
                        </v-slide-item>
                    </v-slide-group>
                </v-sheet>
            </div>
            <div colspan="7" dense :height="((parentHeight - 50)/16*2)-15" class="d-flex flex-column justify-start">
                <v-sheet width="100%" :height="((parentHeight - 50)/16*2)-15" class="mx-auto">
                    <v-row no-gutters>
                        <v-col lg="7" cols="7" class="text-center">
                            <div class="d-flex flex-row">
                                <v-card v-model="arrTopBarB[0].value" outlined class="mx-1 black--text" :height="(((parentHeight - 50)/16*2)-30)/2" :color="selectedCardB&&selectedCardNmB==arrTopBarB[0].value?'#FFE6E6':'#E9F2FA'" @click="onActiveCardB(arrTopBarB[0].value,true)" width="48.5%">
                                    <v-row dense align="center" justify="space-between">
                                        <v-col lg="7" cols="7" class="text-left">
                                            <span class="font-weight-bold text-body-2 mx-1">{{arrTopBarB[0].content}}</span>
                                        </v-col>
                                        <v-col lg="5" cols="5" class="text-center">
                                            <span class="font-weight-bold text-body-2">{{arrTopBarB[0].content1}}&nbsp;&nbsp;{{arrTopBarB[0].content2}}</span>
                                        </v-col>
                                    </v-row>
                                </v-card>
                            </div>
                        </v-col>
                        <v-col lg="1" cols="1" class="text-center"></v-col>
                        <v-col lg="4" cols="4" class="text-center">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="popup" :btn_text="$t('collect_data')" :disabled="isProcessing" @onclick="onClick('collectLogin')" />
                            </div>
                        </v-col>
                    </v-row>
                    <v-row no-gutters class="pt-1">
                        <v-col lg="7" cols="7" class="text-center">
                            <div class="d-flex flex-row">
                                <v-card v-model="arrTopBarB[1].value" outlined class="mx-1 black--text" :height="(((parentHeight - 50)/16*2)-30)/2" :color="selectedCardB&&selectedCardNmB==arrTopBarB[1].value?'#FFE6E6':'#E9F2FA'" @click="onActiveCardB(arrTopBarB[1].value,true)" width="80%">
                                    <v-row dense align="center" justify="space-between">
                                        <v-col lg="7" cols="7" class="text-left">
                                            <span class="font-weight-bold text-body-2 mx-1">{{arrTopBarB[1].content}}</span>
                                        </v-col>
                                        <v-col lg="5" cols="5" class="text-center">
                                            <span class="font-weight-bold text-body-2">{{arrTopBarB[1].content1}}&nbsp;&nbsp;{{arrTopBarB[1].content2}}</span>
                                        </v-col>
                                    </v-row>
                                </v-card>
                                <v-card v-model="arrTopBarB[2].value" outlined class="mx-1 black--text" :height="(((parentHeight - 50)/16*2)-30)/2" :color="selectedCardB&&selectedCardNmB==arrTopBarB[2].value?'#FFE6E6':'#E9F2FA'" @click="onActiveCardB(arrTopBarB[2].value,true)" width="80%">
                                    <v-row dense align="center" justify="space-between">
                                        <v-col lg="7" cols="7" class="text-left">
                                            <span class="font-weight-bold text-body-2 mx-1">{{arrTopBarB[2].content}}</span>
                                        </v-col>
                                        <v-col lg="5" cols="5" class="text-center">
                                            <span class="font-weight-bold text-body-2">{{arrTopBarB[2].content1}}&nbsp;&nbsp;{{arrTopBarB[2].content2}}</span>
                                        </v-col>
                                    </v-row>
                                </v-card>
                            </div>
                        </v-col>
                        <v-col lg="1" cols="1" class="text-center">

                        </v-col>
                        <v-col lg="5" cols="5" class="text-center"></v-col>
                    </v-row>
                </v-sheet>
            </div>
        </GwGridLayout>
        <GwGridLayout flat dense child colsPerRow="1" @callBackHeight="child2Height = $event" :containerHeight="(parentHeight - 50)/16*14">

            <!-- [B] Month  -->
            <BaseDatePicker colspan="1" month default :label="$t('month')" v-model="dtMonth" />
            <BaseDatePicker colspan="1" start :label="$t('trans_date_from')" v-model="dtTransFrom" />
            <BaseDatePicker colspan="1" end :label="$t('trans_date_to')" v-model="dtTransTo" />
            <!-- [B]   -->
            <div colspan="4" />
            <!-- [B] Button -->
            <GwFlexBox colspan="5" class="d-flex justify-end">
                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick('')" />
                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('')" />
                <BaseButton icon_type="confirm" :btn_text="$t('make_slip')" :disabled="isProcessing" @onclick="onClick('')" />
                <BaseButton icon_type="cancel" :btn_text="$t('cancel_slip')" :disabled="isProcessing" @onclick="onClick('')" />
            </GwFlexBox>
            <!-- [B] Grid Data  -->
            <BaseGridView colspan="12" ref="grdData" :autoresize="true" :selectionmode="'multiplecellsextended'" :max_height="((parentHeight - 50)/16*14)-60" :header="grdData.header" :sel_procedure="grdData.procSel" :upd_procedure="grdData.prodcUpd" :filter_paras="grdData.paraSel" :update_paras="grdData.paraUpd" @onSelectionChanged="grdDataSelChange" @cellDblClick="grdDataDblClick" @cellClick="grdDataClick" @setDataSource="grdDataAfterLoad" />

        </GwGridLayout>
    </GwGridLayout>
    <!--== [B][Popup]==-->
    <v-dialog v-model="dlgCollectData" persistent :width="windowWidth/4">
        <v-card>
            <v-card-title class="headline primary-gradient white--text py-2">
                <span>
                    <h5>{{$t("collect_data")}}</h5>
                </span>
                <v-spacer></v-spacer>
                <v-btn icon dark @click="dlgCollectData = false">
                    <v-icon>mdi-close</v-icon>
                </v-btn>
            </v-card-title>
            <v-card-text>
                <div v-if="check_Login_loading">
                    <span class="text-h6 red--text">{{wmsgLogin}}</span>
                </div>
                <div v-if="!check_Login_loading">
                    <div class="text-h6 mb-1 pa-2">
                        {{this.$t("last_updated_date")}}{{':'}}&nbsp;<span class="red--text">{{arrCollectData.COLLECT_DATE}}</span>
                    </div>
                    <div class="d-flex pa-1">
                        <BaseDatePicker colspan="1" start :label="$t('trans_date_from')" v-model="dtCTransFrom" /> &nbsp;&nbsp;&nbsp;
                        <BaseDatePicker colspan="1" end :label="$t('trans_date_to')" v-model="dtCTransTo" />
                    </div>
                    <div class="text-h7 pt-5">{{`* ${this.$t("the_collection_period_can_be_searched_up_to_1_month")}`}}</div>

                </div>
                <v-dialog v-model="overlaydlg" :scrim="false" persistent width="auto">
                    <v-card class="headline primary-gradient white--text py-2">
                        <v-card-text>
                            <span class="text-h6 white--text ">{{statusProcess}}</span>
                            <v-progress-linear indeterminate color="white" class="mb-0"></v-progress-linear>
                        </v-card-text>
                    </v-card>
                </v-dialog>
            </v-card-text>
            <v-card-actions>
                <div class="d-flex justify-center w-100" v-if="!check_Login_loading">
                    <BaseButton icon_type="confirm" :btn_text="$t('collect_data')" :disabled="isProcessing" @onclick="onClick('collectData')" />
                    <BaseButton icon_type="close" :btn_text="$t('cancel')" :disabled="isProcessing" @onclick="onClick('collectCancel')" />
                </div>
            </v-card-actions>
        </v-card>
    </v-dialog>
    <!--== [E][Popup]==-->
    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <!--===[E][include component tag]===-->
    <!--== [B][List Include Popup]==-->
    <GwLoading :visible="gwLoading" />
    <!-- <v-overlay :value="overlay" :absolute="true" opacity=0.3>
        <v-progress-circular indeterminate size="50"></v-progress-circular>
    </v-overlay> -->
</div>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
/*===[E][import components address]==================*/
export default {
    /*===[B][components]===================*/
    components: {},
    /*===[B][data]=========================*/
    data: () => ({
        /*==[]=================*/
        parentHeight: 0,
        child1Height: 0,
        child2Height: 0,
        actClick: "",
        actChange: "",
        arrSlider: [],
        gwLoading: false,
        overlay: false,
        check_Login_loading: false,
        wmsgLogin: "",
        /*==[]=================*/
        dtMonth: "",
        dtTransFrom: "",
        dtTransTo: "",
        /*==[B] TOP BAR=========*/
        arrTopBarA: [],
        sheetActive: false,
        selectedCard: false,
        selectedCardNm: "",
        arrTopBarBB: ['0', '0', '0'],
        sheetActiveB: false,
        selectedCardB: false,
        selectedCardNmB: "",
        arrTopBarCnt: {
            TOTAL: 0,
            TOTAL_SALE_EINV: 0,
            TOTAL_PURCHASE_EINV: 0,
            TOTAL_PURCHASE_RECEIPT: 0,
            TTWAIT: 0,
            TTWAIT_SALE_EINV: 0,
            TTWAIT_PURCHASE_EINV: 0,
            TTWAIT_PURCHASE_RECEIPT: 0,
            TTFINISHED: 0,
            TTFINISHED_SALE_EINV: 0,
            TTFINISHED_PURCHASE_EINV: 0,
            TTFINISHED_PURCHASE_RECEIPT: 0
        },
        statusProcess:"",
        /*==[B] grid Data=================*/
        grdData: {
            header: [{}],
            procSel: "",
            prodcUpd: "",
            paraSel: [],
            paraUpd: []
        },
        /*==[B] dialog popup========*/
        dlgCollectData: false,
        arrCollectData: {
            COLLECT_DATE: ""
        },
        dtCTransFrom: "",
        dtCTransTo: "",
        wcookie: "",
        overlaydlg: false
    }),
    /*===[B][created]======================*/
    async created() {
        this.initForm();
        await this.callStatus();
    },
    /*===[B][watch]========================*/
    watch: {
        dtMonth(val) {
            this.onChange('month', val);
        },
        dlgCollectData(val) {
            if (val == false) {
                this.callStatus();
            }
        }
    },
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        initHeight() {
            let _initHeight = this.parentHeight;
            return _initHeight;
        },
        arrTopBar() {
            /*=={Create Top Bar A}=====*/
            this.arrTopBarA = [];
            for (let i = 1; i <= 3; i++) {
                let obj = {
                    value: (i == 1 ? 'TOTAL' : i == 2 ? 'WAIT' : 'FINISHED'),
                    content: `${this.$t((i==1?'total':i==2?'wait':'finished'))}`,
                    content1: (i == 1 ? this.arrTopBarCnt.TOTAL : i == 2 ? this.arrTopBarCnt.TTWAIT : this.arrTopBarCnt.TTFINISHED),
                    content2: `${this.$t('case')}`,
                };
                this.arrTopBarA.push(obj);
            }
            return this.arrTopBarA;
        },
        arrTopBarB() {
            /*=={Create Top Bar A}=====*/
            let arrTopBarAB = [];
            for (let i = 1; i <= 3; i++) {
                /*=={Create Top Bar B}=====*/
                for (let i = 1; i <= 3; i++) {
                    let obj = {
                        value: (i == 1 ? 'SALE_EINV' : i == 2 ? 'PURCHASE_EINV' : 'PURCHASE_RECEIPT'),
                        content: `${this.$t((i==1?'sale_einvoice':i==2?'purchase_einvoice':'purchase_receipt'))}`,
                        content1: this.arrTopBarBB[i - 1],
                        content2: `${this.$t('case')}`,
                    };
                    arrTopBarAB.push(obj);
                }
            }
            return arrTopBarAB;
        }
    },
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        /*===[body init]=======*/
        initForm() {
            /*=={Create grdData Header, Procedure, Parameter} */
            let _header = this.getHeaderM();
            this.grdData = {
                header: _header,
                procSel: "WAERP_SEL_6091010_01_NC",
                prodcUpd: "WAERP_UPD_6091010_01",
                paraSel: [this.dtTransFrom, this.dtTransTo, '', '', '', '', '', ''],
                paraUpd: ['PK']
            }
        },
        async callStatus() {
            const dsoStatus = {
                type: 'list',
                selpro: 'WAERP_SEL_6091010_02_STT_NC',
                para: ['TWF', '', '', '', '', '']
            }
            let rtndsoStatus = await this._dsoCall(dsoStatus, 'select', false);
            this.arrTopBarCnt = {
                TOTAL: 0,
                TOTAL_SALE_EINV: 0,
                TOTAL_PURCHASE_EINV: 0,
                TOTAL_PURCHASE_RECEIPT: 0,
                TTWAIT: 0,
                TTWAIT_SALE_EINV: 0,
                TTWAIT_PURCHASE_EINV: 0,
                TTWAIT_PURCHASE_RECEIPT: 0,
                TTFINISHED: 0,
                TTFINISHED_SALE_EINV: 0,
                TTFINISHED_PURCHASE_EINV: 0,
                TTFINISHED_PURCHASE_RECEIPT: 0
            }
            this.arrCollectData.COLLECT_DATE= ""; 
            if (rtndsoStatus.length > 0) {
                this.arrTopBarCnt = {
                    TOTAL: rtndsoStatus[0].TOTAL,
                    TOTAL_SALE_EINV: rtndsoStatus[0].TOTAL_SALE_EINV,
                    TOTAL_PURCHASE_EINV: rtndsoStatus[0].TOTAL_PURCHASE_EINV,
                    TOTAL_PURCHASE_RECEIPT: rtndsoStatus[0].TOTAL_PURCHASE_RECEIPT,

                    TTWAIT: rtndsoStatus[0].TTWAIT,
                    TTWAIT_SALE_EINV: rtndsoStatus[0].TTWAIT_SALE_EINV,
                    TTWAIT_PURCHASE_EINV: rtndsoStatus[0].TTWAIT_PURCHASE_EINV,
                    TTWAIT_PURCHASE_RECEIPT: rtndsoStatus[0].TTWAIT_PURCHASE_RECEIPT,

                    TTFINISHED: rtndsoStatus[0].TTFINISHED,
                    TTFINISHED_SALE_EINV: rtndsoStatus[0].TTFINISHED_SALE_EINV,
                    TTFINISHED_PURCHASE_EINV: rtndsoStatus[0].TTFINISHED_PURCHASE_EINV,
                    TTFINISHED_PURCHASE_RECEIPT: rtndsoStatus[0].TTFINISHED_PURCHASE_RECEIPT
                };
                this.arrCollectData.COLLECT_DATE= rtndsoStatus[0].COLLECT_DATE;
            }
            this.onActiveCard("TOTAL", true);
        },
        /*===[B][Event Change]=============*/
        async onChange(_action, val = null, _obj = "") {
            this.actChange = _action;
            switch (_action) {
                case 'month':
                    if (val) {
                        this.dtTransFrom = val + "01";
                        this.dtTransTo = val + this._maxDateOfMonth(val);
                    }
                    break;
                case 'statusA':
                    if (_obj == 'TOTAL') {
                        this.arrTopBarBB = [this.arrTopBarCnt.TOTAL_SALE_EINV, this.arrTopBarCnt.TOTAL_PURCHASE_EINV, this.arrTopBarCnt.TOTAL_PURCHASE_RECEIPT];
                    }
                    if (_obj == 'WAIT') {
                        this.arrTopBarBB = [this.arrTopBarCnt.TTWAIT_SALE_EINV, this.arrTopBarCnt.TTWAIT_PURCHASE_EINV, this.arrTopBarCnt.TTWAIT_PURCHASE_RECEIPT];
                    }
                    if (_obj == 'FINISHED') {
                        this.arrTopBarBB = [this.arrTopBarCnt.TTFINISHED_SALE_EINV, this.arrTopBarCnt.TTFINISHED_PURCHASE_EINV, this.arrTopBarCnt.TTFINISHED_PURCHASE_RECEIPT];
                    }
                    setTimeout(() => {
                        this.onActiveCardB("SALE_EINV", true);
                    }, 500);
                    break;
            }
        },
        /*===[B][Event Active Card]=============*/
        async onActiveCard(ptabVal, pselectedCard) {
            this.sheetActive = false;
            if (this.selectedCardNm == ptabVal) {
                if (this.selectedCard == pselectedCard) {
                    this.overlay = true;
                    // this.sheetActive = false;
                    // this.selectedCard = false;
                    // this.onActiveCardB(this.selectedCardNmB, this.selectedCardB);
                } else if (this.selectedCard != pselectedCard) {
                    this.overlay = true;
                    this.selectedCard = true
                    this.selectedCardNm = ptabVal
                    // this.activeComp = ptabVal;
                    this.sheetActive = true;
                }
            } else if (this.selectedCardNm != ptabVal) {
                this.selectedCard = true
                this.selectedCardNm = ptabVal
                // this.onActiveCardB(this.selectedCardNmB, this.selectedCardB);
                // this.activeComp = ptabVal;
                setTimeout(() => {
                    this.overlay = true;
                    this.sheetActive = true;
                }, 510);
            }
            this.onChange('statusA', '', this.selectedCardNm)

        },
        /*===[B][Event Active CardB]=============*/
        async onActiveCardB(ptabValB, pselectedCardB) {
            this.sheetActiveB = false;
            if (this.selectedCardNmB == ptabValB) {
                if (this.selectedCardB == pselectedCardB) {
                    // this.overlay = true;
                    // this.sheetActiveB = false;
                    // this.selectedCardB = false;
                } else if (this.selectedCardB != pselectedCardB) {
                    // this.overlay = true;
                    this.selectedCardB = true
                    this.selectedCardNmB = ptabValB
                    // this.activeComp = ptabVal;
                    this.sheetActiveB = true;
                }
            } else if (this.selectedCardNmB != ptabValB) {
                this.selectedCardB = true
                this.selectedCardNmB = ptabValB
                // this.activeComp = ptabVal;
                setTimeout(() => {
                    // this.overlay = true;
                    this.sheetActiveB = true;
                }, 510);
            }
            setTimeout(() => { 
                this.onClick('search');
            }, 510);
        },
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            switch (_action) {
                case 'collectCancel':
                    this.dlgCollectData = false;
                    break;
                case 'collectLogin':
                    this.dlgCollectData = true;
                    this.check_Login_loading = (_obj == 'CallSVC' ? false : true);
                    this.wmsgLogin = this.$t(_obj == 'CallSVC' ? "missing_connect_wabooks_pls_wait_reconnect" : "pls_wait_check_login_wabooks_account");

                    const rtnData = await this._wcallWaErpCheckUserLogin();
                    if (rtnData && rtnData.BIZ_KEY) {
                        if (rtnData.BIZ_KEY != "") {
                            const rtnDataLogin = await this._wcallWaErpLogin({
                                req_data: {
                                    biz_key: rtnData.BIZ_KEY
                                }
                            });
                            if (rtnDataLogin) {
                                if (rtnDataLogin && rtnDataLogin.RSLT_CD == "0000" && rtnDataLogin.RESP_DATA.BIZ_KEY == rtnData.BIZ_KEY) {
                                    this.check_Login_loading = false;
                                    this.wcookie = rtnDataLogin.COOKIE;
                                    if (_obj == 'CallSVC') {
                                        await this.onClick("collectData", "StopSVC");
                                    }
                                } else {
                                    this.showNotification("warning", this.$t('login_wabooks_erp_api_failed'), "", 10000);
                                    this.wmsgLogin = this.$t('login_wabooks_erp_api_failed');
                                    this.dlgCollectData = false;
                                }
                            }
                        } else {
                            this.showNotification("warning", this.$t('can_not_found_user_password_login_wabooks_erp_api'), "", 10000);
                            this.dlgCollectData = false;
                        }
                    }
                    break;
                case 'collectData':
                    if (this.wcookie == "") {
                        await this.onClick("collectLogin", 'CallSVC');
                    } else { 
                        for (let i = 1; i < 4; i++) {
                            this.overlaydlg = true;
                            this.statusProcess = this.$t(`${i == 1 ? "process_sale_e_invoice..." : i == 2 ? "process_purchase_e_invoice..." : "process_purchase_receipt..."}`);
                            let reqDataSVC = {
                                req_data: {
                                    INQ_DV: "W",
                                    INQ_STR_DT: this.dtCTransFrom,
                                    INQ_END_DT: this.dtCTransTo
                                },
                                api_svc_id: i == 1 ? "WABOOKS_ERP_R006" : i == 2 ? "WABOOKS_ERP_R007" : "WABOOKS_ERP_R008",
                                wcookie: this.wcookie
                            }
                            const rtnDataSVC = await this._wcallWaErpService(reqDataSVC);
                            if (rtnDataSVC && rtnDataSVC.data) {
                                this.overlaydlg = false;
                                let _data = rtnDataSVC.data;
                                let chkMissingConnectAPI = _data.RSLT_CD;
                                if (chkMissingConnectAPI != "" && chkMissingConnectAPI == "0000") {
                                    this.showNotification("info", _data.RSLT_MSG, "", 3000);

                                }
                                // if (chkMissingConnectAPI != "" && chkMissingConnectAPI == "SES001" && _obj == '') {
                                //     await this.onClick("collectLogin", 'CallSVC');
                                // }
                                if (chkMissingConnectAPI != "" && chkMissingConnectAPI != "0000" && _obj == 'StopSVC') {
                                    this.showNotification("warning", this.$t(_data.RSLT_MSG), "", 5000);
                                }
                            }
                        }
                        setTimeout(() => {
                            this.overlaydlg = false;
                        }, 2000);
                        
                    }
                    break;
                case 'makeSlip':

                    break;
                case 'cancelSlip':

                    break;
                case 'exclude':

                    break;
                case 'printSlip':

                    break;

                case 'applyInBatch':

                    break;
                case 'viewSlip':

                    break;
                case 'search':
                    this.grdData.paraSel = [this.dtTransFrom, this.dtTransTo, this.selectedCardNmB, this.selectedCardNm, '', '', '', ''];
                    this.$refs.grdData.loadData();
                    break;
            }
        },
        /*==[Event Grid Data]================ */
        async grdDataAfterLoad() {},
        async grdDataSelChange({
            selectedRowsData
        }) {},
        async grdDataClick({
            rowType,
            data
        }) {},
        async grdDataDblClick({
            rowType,
            data
        }) {},
        getHeaderM() {
            return [{
                dataField: "DOC_TYPE",
                caption: this.$t("doc_type")
            }, {
                dataField: "HAND_REG_YN",
                caption: this.$t("hand_reg_yn")
            }, {
                dataField: "INV_TYPE",
                caption: this.$t("inv_type")
            }, {
                dataField: "EINV_INVOICESTATUS",
                caption: this.$t("einv_invoicestatus")
            }, {
                dataField: "EINV_TITLE",
                caption: this.$t("einv_title")
            }, {
                dataField: "ISSU_DT",
                caption: this.$t("issu_dt")
            }, {
                dataField: "ISSU_CMNM",
                caption: this.$t("issu_cmnm")
            }, {
                dataField: "ISSU_TAX_ID",
                caption: this.$t("issu_tax_id")
            }, {
                dataField: "ISSU_BSUN_POST_ADRS",
                caption: this.$t("issu_bsun_post_adrs")
            }, {
                dataField: "ISSU_BSUN_DTL_ADRS",
                caption: this.$t("issu_bsun_dtl_adrs")
            }, {
                dataField: "ISSU_BSUN_ST",
                caption: this.$t("issu_bsun_st")
            }, {
                dataField: "ISSU_BSUN_CITY",
                caption: this.$t("issu_bsun_city")
            }, {
                dataField: "EINV_SELLERBANKACC",
                caption: this.$t("einv_sellerbankacc")
            }, {
                dataField: "EINV_SELLERBANKNAME",
                caption: this.$t("einv_sellerbankname")
            }, {
                dataField: "ISSU_RPRS_TLPH",
                caption: this.$t("issu_rprs_tlph")
            }, {
                dataField: "EINV_BUYERSIGNBY",
                caption: this.$t("einv_buyersignby")
            }, {
                dataField: "EINV_BUYERFULLNAME",
                caption: this.$t("einv_buyerfullname")
            }, {
                dataField: "TRCO_BSUN_POST_ADRS",
                caption: this.$t("trco_bsun_post_adrs")
            }, {
                dataField: "TRCO_BSUN_DTL_ADRS",
                caption: this.$t("trco_bsun_dtl_adrs")
            }, {
                dataField: "TRCO_BSUN_ST",
                caption: this.$t("trco_bsun_st")
            }, {
                dataField: "TRCO_BSUN_CITY",
                caption: this.$t("trco_bsun_city")
            }, {
                dataField: "TRCO_TAX_ID",
                caption: this.$t("trco_tax_id")
            }, {
                dataField: "EINV_BUYERBANKACC",
                caption: this.$t("einv_buyerbankacc")
            }, {
                dataField: "EINV_BUYERBANKNAME",
                caption: this.$t("einv_buyerbankname")
            }, {
                dataField: "EINV_LISTNUMBER",
                caption: this.$t("einv_listnumber")
            }, {
                dataField: "EINV_LISTDATE",
                caption: this.$t("einv_listdate")
            }, {
                dataField: "TRCO_TRSC_CCY_CD",
                caption: this.$t("trco_trsc_ccy_cd")
            }, {
                dataField: "EINV_PAYMENTTYPE",
                caption: this.$t("einv_paymenttype")
            }, {
                dataField: "APLY_EXCH_RATE",
                caption: this.$t("aply_exch_rate")
            }, {
                dataField: "EINV_RATE",
                caption: this.$t("einv_rate")
            }, {
                dataField: "VN_TOT_AMT",
                caption: this.$t("vn_tot_amt")
            }, {
                dataField: "VN_TOT_VAT_AMT",
                caption: this.$t("vn_tot_vat_amt")
            }, {
                dataField: "SPLY_AMT_SUM",
                caption: this.$t("sply_amt_sum")
            }, {
                dataField: "TAX_AMT_SUM",
                caption: this.$t("tax_amt_sum")
            }, {
                dataField: "TOTL_FEE_AMT",
                caption: this.$t("totl_fee_amt")
            }, {
                dataField: "TOTL_DIS_AMT",
                caption: this.$t("totl_dis_amt")
            }, {
                dataField: "TOTL_AMT",
                caption: this.$t("totl_amt")
            }, {
                dataField: "EINV_TOTALAMTINLETTER",
                caption: this.$t("einv_totalamtinletter")
            }, {
                dataField: "EINV_MCCQT",
                caption: this.$t("einv_mccqt")
            }, {
                dataField: "EINV_SELLERSIGNDATE",
                caption: this.$t("einv_sellersigndate")
            }, {
                dataField: "EINV_SELLERSIGNTIME",
                caption: this.$t("einv_sellersigntime")
            }, {
                dataField: "EINV_SELLERSIGNBY",
                caption: this.$t("einv_sellersignby")
            }, {
                dataField: "EINV_ORIGINALINVOICE",
                caption: this.$t("einv_originalinvoice")
            }, {
                dataField: "BUSA_USAG_CD",
                caption: this.$t("busa_usag_cd")
            }, {
                dataField: "CONT",
                caption: this.$t("cont")
            }, {
                dataField: "PRJT_NO",
                caption: this.$t("prjt_no")
            }, {
                dataField: "PAY_DUE_CD",
                caption: this.$t("pay_due_cd")
            }, {
                dataField: "DUE_DT",
                caption: this.$t("due_dt")
            }, {
                dataField: "APPR_SEQ_NO",
                caption: this.$t("appr_seq_no")
            }, {
                dataField: "PROV_STTS",
                caption: this.$t("prov_stts")
            }, {
                dataField: "EINV_TESTRESULTS",
                caption: this.$t("einv_testresults")
            }, {
                dataField: "REG_ID",
                caption: this.$t("reg_id")
            }, {
                dataField: "REG_DTM",
                caption: this.$t("reg_dtm")
            }, {
                dataField: "MOD_ID",
                caption: this.$t("mod_id")
            }, {
                dataField: "MOD_DTM",
                caption: this.$t("mod_dtm")
            }];
        }
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6099060 Cost Center SAP]
[create][vng-154/dvg 2022.08.09 
*********************Modify info**********************  
****************************************************** 
=====================================================================-->
