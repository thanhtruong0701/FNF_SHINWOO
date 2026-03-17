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
                        <v-slide-item v-for="(item,n) in arrTopBarA" :key="n" :height="((parentHeight - 50)/16*2)-15">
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
                                <BaseButton icon_type="popup" :btn_text="$t('collect_data')" :disabled="isProcessing" />
                            </div>
                        </v-col>
                    </v-row>
                    <v-row no-gutters class="pt-1">
                        <v-col lg="7" cols="7" class="text-center">
                            <div class="d-flex flex-row">
                                <v-card v-model="arrTopBarB[1].value" outlined class="mx-1 black--text" :height="(((parentHeight - 50)/16*2)-30)/2" :color="selectedCardB&&selectedCardNmB==arrTopBarB[1].value?'#FFE6E6':'#E9F2FA'" @click="onActiveCardB(arrTopBarB[1].value,true)" width="48.5%">
                                    <v-row dense align="center" justify="space-between">
                                        <v-col lg="7" cols="7" class="text-left">
                                            <span class="font-weight-bold text-body-2 mx-1">{{arrTopBarB[1].content}}</span>
                                        </v-col>
                                        <v-col lg="5" cols="5" class="text-center">
                                            <span class="font-weight-bold text-body-2">{{arrTopBarB[1].content1}}&nbsp;&nbsp;{{arrTopBarB[1].content2}}</span>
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
                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" />
                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" />
                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" />
                <BaseButton icon_type="confirm" :btn_text="$t('make_slip')" :disabled="isProcessing" />
                <BaseButton icon_type="cancel" :btn_text="$t('cancel_slip')" :disabled="isProcessing" />
            </GwFlexBox>
            <!-- [B] Grid Data  -->
            <BaseGridView colspan="12" ref="grdData" :selectionmode="'multiplecellsextended'" :max_height="((parentHeight - 50)/16*14)-60" :header="grdData.header" :sel_procedure="grdData.procSel" :upd_procedure="grdData.prodcUpd" :filter_paras="grdData.paraSel" :update_paras="grdData.paraUpd" @onSelectionChanged="grdDataSelChange" @cellDblClick="grdDataDblClick" @cellClick="grdDataClick" @setDataSource="grdDataAfterLoad" />

        </GwGridLayout>
    </GwGridLayout>
    <!--== [B][Popup]==-->

    <!--== [E][Popup]==-->
    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <!--===[E][include component tag]===-->
    <!--== [B][List Include Popup]==-->
    <GwLoading :visible="gwLoading" />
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
        /*==[]=================*/
        dtMonth: "",
        dtTransFrom: "",
        dtTransTo: "",
        /*==[B] TOP BAR=========*/
        arrTopBarA: [],
        sheetActive: false,
        selectedCard: false,
        selectedCardNm: "",
        arrTopBarB: [],
        sheetActiveB: false,
        selectedCardB: false,
        selectedCardNmB: "",
        /*==[B] grid Data=================*/
        grdData: {
            header: [{}],
            procSel: "",
            prodcUpd: "",
            paraSel: [],
            paraUpd: []
        },
    }),
    /*===[B][created]======================*/
    async created() {
        this.initForm();
    },
    /*===[B][watch]========================*/
    watch: {
        dtMonth(val) {
            this.onChange('month', val);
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
    },
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        /*===[body init]=======*/
        initForm() {
            /*=={Create Top Bar A}=====*/
            for (let i = 1; i <= 3; i++) {
                let obj = {
                    value: (i == 1 ? 'TOTAL' : i == 2 ? 'WAIT' : 'FINISHED'),
                    content: `${this.$t((i==1?'total':i==2?'wait':'finished'))}`,
                    content1: `${i}`,
                    content2: `${this.$t('case')}`,
                };
                this.arrTopBarA.push(obj);
            }
            /*=={Create Top Bar B}=====*/
            for (let i = 1; i <= 2; i++) {
                let obj = {
                    value: (i == 1 ? 'CR_COLLECTION' :  'DR_PAYMENT'),
                    content: `${this.$t((i==1?'credit' :'debit'))}`,
                    content1: `${i}`,
                    content2: `${this.$t('case')}`,
                };
                this.arrTopBarB.push(obj);
            }
            /*=={Create grdData Header, Procedure, Parameter} */
            let _header = [{
                dataField: "TRANS_DT",
                caption: this.$t("trans_date"),
                dataType: 'date'
            }];
            this.grdData = {
                header: _header,
                procSel: "WAERP_SEL_6091010_01",
                prodcUpd: "WAERP_UPD_6091010_01",
                paraSel: ['PK'],
                paraUpd: [this.dtTransFrom, this.dtTransTo, '', '', '', '', '', '']
            }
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
            }
        },
        /*===[B][Event Active Card]=============*/
        async onActiveCard(ptabVal, pselectedCard) {
            this.sheetActive = false;
            if (this.selectedCardNm == ptabVal) {
                if (this.selectedCard == pselectedCard) {
                    // this.overlay = true;
                    this.sheetActive = false;
                    this.selectedCard = false;
                } else if (this.selectedCard != pselectedCard) {
                    // this.overlay = true;
                    this.selectedCard = true
                    this.selectedCardNm = ptabVal
                    // this.activeComp = ptabVal;
                    this.sheetActive = true;
                }
            } else if (this.selectedCardNm != ptabVal) {
                this.selectedCard = true
                this.selectedCardNm = ptabVal
                // this.activeComp = ptabVal;
                setTimeout(() => {
                    // this.overlay = true;
                    this.sheetActive = true;
                }, 510);
            }
        },
        /*===[B][Event Active CardB]=============*/
        async onActiveCardB(ptabValB, pselectedCardB) {
            this.sheetActiveB = false;
            if (this.selectedCardNmB == ptabValB) {
                if (this.selectedCardB == pselectedCardB) {
                    // this.overlay = true;
                    this.sheetActiveB = false;
                    this.selectedCardB = false;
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
        },
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            switch (_action) {
                case 'collectData':
                    let reqData = {
                        req_data: null,
                        api_svc_id: "WABOOKS_ERP_R001",
                        svc_type: "wSearchCompanyForlogin"
                    }
                    const rtnData = await this._callWaBooksErpAPI(reqData);
                    if (rtnData && rtnData.data) {
                        let RESP_DATA = rtnData.data.RESP_DATA
                        reqData = {
                            req_data: {
                                biz_key: RESP_DATA.REC[0].BIZ_KEY
                            },
                            api_svc_id: "WABOOKS_ERP_R002",
                            svc_type: "wLogin"
                        }
                        const rtnDataLogin = await this._callWaBooksErpAPI(reqData);
                        if (rtnDataLogin) {
                            console.log(rtnDataLogin)
                        }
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
