<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense>
        <v-col cols="12">
            <v-card>
                <v-row dense class="pl-5 pt-0 pr-2">
                    <v-col cols="2">
                        <BaseCardLabel :title="$t('day')" @click="onClick('SEARCH')">
                            <template v-slot:append>
                                <DatePicker :isClearable="true" :defaultType="'today'" :isDisabled="true" :inputValue="getToday" @returnValue="getToday = $event"></DatePicker>
                            </template>
                        </BaseCardLabel>
                    </v-col>
                    <!-- <v-col cols="1">
                        <v-card :color="'#54BAB9'" height="50px" width="120px" @click="onClick('SEARCH')">
                            <v-card-title class="text-h6 align-center justify-center pa-2 pt-2" v-text="$t('sap')"></v-card-title>
                        </v-card>
                    </v-col>
                    <v-col cols="1">
                        <v-card :color="'#9ED2C6'" height="50px" width="120px" @click="onClick('SEARCH')">
                            <v-card-title class="text-h6 align-center justify-center pa-2 pt-2" v-text="$t('erp')"></v-card-title>
                        </v-card>
                    </v-col> -->
                </v-row>
                <v-row no-gutters class="pa-0 justify-space-between"> 
                    <v-col cols="12" class="pl-5 pb-1">
                        <div class="d-flex flex-no-wrap justify-space">
                            <v-card :color="'#54BAB9'" height="65px" width="210px" @click="onClick('CHANGE','showST')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('1_standard_code')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY1"></v-card-subtitle>
                            </v-card>&nbsp;
                            <v-card :color="'#54BAB9'" height="65px" width="210px" @click="onClick('CHANGE','showCCode')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('2_common_code')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY2"></v-card-subtitle>
                            </v-card>&nbsp;
                            <v-card :color="'#54BAB9'" height="65px" width="210px" @click="onClick('CHANGE','showItem')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('3_item')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY3"></v-card-subtitle>
                            </v-card>&nbsp;
                            <v-card :color="'#54BAB9'" height="65px" width="210px" @click="onClick('CHANGE','showSP')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('4_supplier')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY4"></v-card-subtitle>
                            </v-card>&nbsp;
                            <v-card :color="'#54BAB9'" height="65px" width="210px" @click="onClick('CHANGE','showCT')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('5_customer')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY5"></v-card-subtitle>
                            </v-card>&nbsp;
                            <v-card :color="'#54BAB9'" height="65px" width="210px" @click="onClick('CHANGE','showCC')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('6_cost_center')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY6"></v-card-subtitle>
                            </v-card>&nbsp;
                            <v-card :color="'#54BAB9'" height="65px" width="210px" @click="onClick('CHANGE','showPC')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('7_profit_center')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY7"></v-card-subtitle>
                            </v-card>
                        </div>
                        <div class="d-flex flex-no-wrap justify-space pt-1">
                            <v-card :color="'#9ED2C6'" height="65px" width="210px" @click="onClick('CHANGE','showST','N')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('1_account_code')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY8"></v-card-subtitle>
                            </v-card>&nbsp;
                            <v-card :color="'#9ED2C6'" height="65px" width="210px" @click="onClick('CHANGE','showCCode','N')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('2_common_code')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY9"></v-card-subtitle>
                            </v-card>&nbsp;
                            <v-card :color="'#9ED2C6'" height="65px" width="210px" @click="onClick('CHANGE','showItem','N')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('3_item')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY10"></v-card-subtitle>
                            </v-card>&nbsp;
                            <v-card :color="'#9ED2C6'" height="65px" width="210px" @click="onClick('CHANGE','showSP','N')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('4_supplier')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY11"></v-card-subtitle>
                            </v-card>&nbsp;
                            <v-card :color="'#9ED2C6'" height="65px" width="210px" @click="onClick('CHANGE','showCT','N')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('5_customer')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY12"></v-card-subtitle>
                            </v-card>&nbsp;
                            <v-card :color="'#9ED2C6'" height="65px" width="210px" @click="onClick('CHANGE','showCC','N')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('6_cost_center')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY13"></v-card-subtitle>
                            </v-card>&nbsp;
                            <v-card :color="'#9ED2C6'" height="65px" width="210px" @click="onClick('CHANGE','showPC','N')">
                                <v-card-title class="text-h6 align-left pa-1" v-text="$t('7_profit_center')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.QTY14"></v-card-subtitle>
                            </v-card>
                        </div>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters v-show="showST" class="pa-2">
        <v-col cols='12'>
            <FRM6099050 :customHeight="initHeight" :receiveyn="receiveynST" />
        </v-col>
    </v-row>
    <v-row no-gutters v-show="showCCode" class="pa-2">
        <v-col cols='12'>
            <FRM6099030 :customHeight="initHeight" :receiveyn="receiveynCCode" />
        </v-col>
    </v-row>
    <v-row no-gutters v-show="showItem" class="pa-2">
        <v-col cols='12'>
            <FRM6099040 :customHeight="initHeight" :receiveyn="receiveynItem" />
        </v-col>
    </v-row>
    <v-row no-gutters v-show="showSP" class="pa-2">
        <v-col cols='12'>
            <FRM6099020 :customHeight="initHeight" :receiveyn="receiveynSP" />
        </v-col>
    </v-row>
    <v-row no-gutters v-show="showCT" class="pa-2">
        <v-col cols='12'>
            <FRM6099010 :customHeight="initHeight" :receiveyn="receiveynCT" />
        </v-col>
    </v-row>
    <v-row no-gutters v-show="showCC" class="pa-2">
        <v-col cols='12'>
            <FRM6099070 :customHeight="initHeight" :receiveyn="receiveynCC" />
        </v-col>
    </v-row>
    <v-row no-gutters v-show="showPC" class="pa-2">
        <v-col cols='12'>
            <FRM6099060 :customHeight="initHeight" :receiveyn="receiveynPC" />
        </v-col>
    </v-row>
    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <GwLoading :visible="gwLoading" />
    <!--===[E][include component tag]===-->
</v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<style>
.myClassSap {
    background-color: #54BAB9;
}

.myClassActive {
    background-color: black;
}
</style> 

<script>
/*===[B][import components address]==================*/
import FRM6099010 from "@/pages/60/99/6099010";
import FRM6099020 from "@/pages/60/99/6099020";
import FRM6099030 from "@/pages/60/99/6099030";
import FRM6099040 from "@/pages/60/99/6099040";
import FRM6099050 from "@/pages/60/99/6099050";
import FRM6099060 from "@/pages/60/99/6099060";
import FRM6099070 from "@/pages/60/99/6099070";
/*===[E][import components address]==================*/
export default {
    /*===[B][components]===================*/
    components: {
        FRM6099010,
        FRM6099020,
        FRM6099030,
        FRM6099040,
        FRM6099050,
        FRM6099060,
        FRM6099070
    },
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: "",
            actGrid: "",
            arrTopBar: {},
            getToday: '',
            showST: false,
            showCCode: false,
            showItem: false,
            showSP: false,
            showCT: false,
            showCC: false,
            showPC: false,
            receiveynST: "ALL",
            receiveynCCode: "ALL",
            receiveynItem: "ALL",
            receiveynSP: "ALL",
            receiveynCT: "ALL",
            receiveynCC: "ALL",
            receiveynPC: "ALL",
            gwLoading: false
        }),
    /*===[B][created]======================*/
    async created() {
        this.arrTopBar = {
            QTY1: '0',
            QTY2: '0',
            QTY3: '0',
            QTY4: '0',
            QTY5: '0',
            QTY6: '0',
            QTY7: '0',
            QTY8: '0',
            QTY9: '0',
            QTY10: '0',
            QTY11: '0',
            QTY12: '0',
            QTY13: '0',
            QTY14: '0'
        };
        this.onClick('SEARCH');
    },
    /*===[B][watch]========================*/
    watch: {},
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        initHeight() {
            return this._calculateHeight(this.formContainerHeight, 65);
        },

    },
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "", _typeYn = 'ALL') {
            this.actClick = _action;
            switch (_action) {
                case 'SEARCH':
                    this.OnDashBoard();
                    break;
                case 'CHANGE':
                    this.gwLoading = true;
                    this.showST = false;
                    this.showCCode = false;
                    this.showItem = false;
                    this.showSP = false;
                    this.showCT = false;
                    this.showCC = false;
                    this.showPC = false;

                    switch (_obj) {
                        case "showST":
                            this.showST = true;
                            this.receiveynST = _typeYn;
                            break;
                        case "showCCode":
                            this.showCCode = true;
                            this.receiveynCCode = _typeYn;
                            break;
                        case "showItem":
                            this.showItem = true;
                            this.receiveynItem = _typeYn;
                            break;
                        case "showSP":
                            this.showSP = true;
                            this.receiveynSP = _typeYn;
                            break;
                        case "showCT":
                            this.showCT = true;
                            this.receiveynCT = _typeYn;
                            break;
                        case "showCC":
                            this.showCC = true;
                            this.receiveynCC = _typeYn;
                            break;
                        case "showPC":
                            this.showPC = true;
                            this.receiveynPC = _typeYn;
                            break;
                    }

                    setTimeout(() => {
                        this.gwLoading = false;
                    }, 500);
                    break;
            }
        },
        async OnDashBoard() {
            let _sp = "AC_SEL_6099090_01_NOCACHE";
            let _param = [this.getToday];
            const dso = {
                type: 'control',
                selpro: _sp,
                para: _param
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                this.arrTopBar = result;
            }
        },
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6099070 Cost Center SAP]
[create][vng-154/dvg 2022.08.09 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
