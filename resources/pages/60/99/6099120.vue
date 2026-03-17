<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense>
        <v-col cols="12">
            <v-card>
                <!-- <v-row no-gutters class="pl-5 pt-1 pr-2">
                    <v-col cols="2">
                        <BaseCardLabel :title="$t('day')" @click="onClick('SEARCH')">
                            <template v-slot:append>
                                <DatePicker class="red" :isClearable="false" :defaultType="'today'" :isDisabled="false" :inputValue="getToday" @returnValue="getToday = $event"></DatePicker>
                            </template>
                        </BaseCardLabel>
                    </v-col>
                    <v-col cols="1">
                        <v-card :color="'#54BAB9'"  height="50px" width="120px" @click="onClick('SEARCH')">
                            <v-card-title class="text-h7 align-center justify-center pa-2 pt-2" v-text="$t('sap')"></v-card-title>
                        </v-card>
                    </v-col> -->
                    <!-- <v-col cols="1">
                        <v-card :color="'#9ED2C6'"  height="50px" width="120px" @click="onClick('SEARCH')">
                            <v-card-title class="text-h7 align-center justify-center pa-2 pt-2" v-text="$t('erp')"></v-card-title>
                        </v-card>
                    </v-col>
                </v-row> -->
                <v-row no-gutters class="pa-2">
                    <v-col cols="2" class="pa-1">
                        <BaseCardLabel :title="$t('day')" @click="onClick('SEARCH')">
                            <template v-slot:append>
                                <DatePicker class="red" :isClearable="false" :defaultType="'today'" :isDisabled="false" :inputValue="getToday" @returnValue="getToday = $event"></DatePicker>
                            </template>
                        </BaseCardLabel>
                    </v-col>
                    <v-col cols="10">
                        <div class=" d-flex flex-no-wrap justify-space">
                            <v-card :color="'#54BAB9'"  height="100px" width="250px" @click="onClick('CHANGE','sap')">
                                <v-card-title class="text-h7 justify-left align-left pa-1" v-text="$t('1_slip_header_sap')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-left pa-0 pt-2" v-text="l_year +': '+arrTopBar.QTY1"></v-card-subtitle>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-left pa-0" v-text="l_month+': '+arrTopBar.QTY2"></v-card-subtitle>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-left pa-0" v-text="l_date +': '+arrTopBar.QTY3"></v-card-subtitle>
                            </v-card>
                            &nbsp; 
                            <v-card :color="'#54BAB9'"  height="100px" width="250px" @click="onClick('CHANGE','sap')">
                                <v-card-title class="text-h7 justify-left align-left pa-1" v-text="$t('2_slip_line_sap')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pa-0 pt-2" v-text="l_year +': '+arrTopBar.QTY4"></v-card-subtitle>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pa-0" v-text="l_month+': '+arrTopBar.QTY5"></v-card-subtitle>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pa-0" v-text="l_date +': '+arrTopBar.QTY6"></v-card-subtitle>
                            </v-card>
                        </div>
                        <div class=" d-flex flex-no-wrap justify-space pt-1">
                            <v-card :color="'#9ED2C6'"  height="100px" width="250px" @click="onClick('CHANGE','erp')">
                                <v-card-title class="text-h7 justify-left align-left pa-1" v-text="$t('3_slip_header')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-left pa-0 pt-2" v-text="l_year +': '+arrTopBar.QTY7"></v-card-subtitle>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pa-0" v-text="l_month+': '+arrTopBar.QTY8"></v-card-subtitle>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pa-0" v-text="l_date +': '+arrTopBar.QTY9"></v-card-subtitle>
                            </v-card>
                            &nbsp; 
                            <v-card :color="'#9ED2C6'"  height="100px" width="250px" @click="onClick('CHANGE','erp')">
                                <v-card-title class="text-h7 justify-left align-left pa-1" v-text="$t('4_slip_line')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-left pa-0 pt-2" v-text="l_year +': '+arrTopBar.QTY10"></v-card-subtitle>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pa-0" v-text="l_month+': '+arrTopBar.QTY11"></v-card-subtitle>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pa-0" v-text="l_date +': '+arrTopBar.QTY12"></v-card-subtitle>
                            </v-card>
                            &nbsp; 
                            <v-card :color="'#9ED2C6'"  height="100px" width="250px" @click="onClick('CHANGE','ap')">
                                <v-card-title class="text-h7 justify-left align-left pa-1" v-text="$t('5_ap')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-left pa-0 pt-2" v-text="l_year +': '+arrTopBar.QTY13"></v-card-subtitle>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pa-0" v-text="l_month+': '+arrTopBar.QTY14"></v-card-subtitle>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pa-0" v-text="l_date +': '+arrTopBar.QTY15"></v-card-subtitle>
                            </v-card>
                            &nbsp; 
                            <v-card :color="'#9ED2C6'"  height="100px" width="250px" @click="onClick('CHANGE','ar')">
                                <v-card-title class="text-h7 justify-left align-left pa-1" v-text="$t('6_ar')"></v-card-title>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-left pa-0 pt-2" v-text="l_year +': '+arrTopBar.QTY16"></v-card-subtitle>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pa-0" v-text="l_month+': '+arrTopBar.QTY17"></v-card-subtitle>
                                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pa-0" v-text="l_date +': '+arrTopBar.QTY18"></v-card-subtitle>
                            </v-card>
                        </div>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters v-show="showSlip" class="pa-1">
        <v-col cols='12'>
            <FRM6099130 :customHeight="initHeight" :proDate="getToday" :typeSearch="typeSearch" />
        </v-col>
    </v-row>

    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <!--===[E][include component tag]===-->
</v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
import FRM6099130 from "@/pages/60/99/6099130";
/*===[E][import components address]==================*/
export default {
    /*===[B][components]===================*/
    components: {
        FRM6099130,
    },
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: "",
            actGrid: "",
            arrTopBar: {},
            getToday: '',
            showSlip: false,
            l_year: "",
            l_month: "",
            l_date: "",
            typeSearch: "sap"
        }),
    /*===[B][created]======================*/
    async created() {
        this.onGeneralStatus();
        this.onClick('SEARCH');
    },
    /*===[B][watch]========================*/
    watch: {
        getToday(val) {
            if (val == '' || val == null || val == 'null') {
                this.getToday = this._CurrentYMD();
            }
            if (val) {
                this.onGeneralStatus()
                this.OnDashBoard()
            }
        }
    },
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        initHeight() {
            return this._calculateHeight(this.formContainerHeight, 55);
        },

    },
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            switch (_action) {
                case 'SEARCH':
                    this.onGeneralStatus()
                    this.OnDashBoard();
                    break;
                case 'CHANGE':
                    this.showSlip = false;
                    this.typeSearch = _obj;
                    this.showSlip = true;
                    
                    // switch (_obj) {
                    //     case "sap":

                    //         break;
                    // }
                    break;
            }
        },
        async OnDashBoard() {
            let _sp = "AC_SEL_6099120_01_NOCACHE";
            let _param = [this.getToday || this._CurrentYMD()];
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
        onGeneralStatus() {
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
                QTY14: '0',
                QTY15: '0',
                QTY16: '0',
                QTY17: '0',
                QTY18: '0',
                QTY19: '0',
                QTY20: '0',
                QTY21: '0',
                QTY22: '0',
                QTY23: '0',
                QTY24: '0'
            };
            this.l_year = this.$t('year') + '(' + this._dateStringFromFormat(this.getToday, 'YYYY') + ')';
            // console.log('[vng-154/dvg] > file: 6099080.vue > line 409 > onGeneralStatus > this.l_year', this.l_year);
            this.l_month = this.$t('month') + '(' + this._dateStringFromFormat(this.getToday, 'YYYY/MM') + ')';
            // console.log('[vng-154/dvg] > file: 6099080.vue > line 411 > onGeneralStatus > this.l_month', this.l_month);
            this.l_date = this.$t('date') + '(' + this._dateStringFromFormat(this.getToday, 'YYYY/MM/DD') + ')';
            // console.log('[vng-154/dvg] > file: 6099080.vue > line 413 > onGeneralStatus > this.l_date', this.l_date);
        }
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
