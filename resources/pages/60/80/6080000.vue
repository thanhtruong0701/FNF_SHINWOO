<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row class="pa-2" dense>
        <v-col cols="3">
            <div class="d-flex justify-left">
                <v-btn-toggle v-model="btnType"   color="deep-purple accent-3"   class="rounded border border-2 border-info" shaped>
                    <v-btn value="process"  title="commcode: COSTMG00"> {{$t("process_costing")}}
                    </v-btn>
                    <v-btn value="basic"  title="commcode: COSTMG01"> {{$t("basic_config")}}
                    </v-btn>
                </v-btn-toggle>
            </div>
        </v-col>
        <v-col cols="1" >
            <BaseDatePicker outlined default month :label="$t('month')" v-model="dtMonth" @change="initDashBoard" />
        </v-col>
        <v-col cols="2" >
            <BaseSelect outlined :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-value="PK" item-text="TEXT" @change="initDashBoard" />
        </v-col>
        <v-col cols="2" >
            <BaseSelect outlined :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace" item-text="TEXT" item-value="PK" @change="initDashBoard" />
        </v-col>
        <v-col cols="2" >
            <BaseSelect outlined :label="$t('factory')" v-model="selFactory" :lstData="cboFactory" item-text="FACTORY_NAME" item-value="PK" @change="initDashBoard" />
        </v-col>
        <v-col >
            <div class="d-flex justify-left">
                <BaseButton icon_type="search" :btn_text="$t('check_process')" @onclick="initDashBoard" :disabled="isProcessing" title="commcode: COSTMG00" />
            </div>
        </v-col>
    </v-row>    <!-- (item.COLOR=='0'?'#FFB6C1':'#98FB98') -->
    <v-row class="pa-2" dense v-show="btnType=='process'?true:false">
        <v-col cols="3" sm="6" lg="3" class="pa-2" align="center" v-for="(item, idx) in arrDashBoard" :key="item.MENU_CD+''+idx">
            <v-card :color="item.COLOR" height="130px" width="350px" @click="onClick(item.MENU_CD)" outlined shaped elevation="5" class="text-left font-weight-bold">
                <v-card-title class="text-h7 font-weight-bold pa-0 pl-3" v-text="item.MENU_NAME" :title="item.MENU_cd"></v-card-title>
                <v-card-text>
                    <GwFlexBox class="flex-column">
                        <span class="font-italic font-weight-bold">{{$t('process_by')+': '+item.PROCESS_BY}}</span>
                        <span class="font-italic font-weight-bold">{{$t('date')+': '+item.PROCESS_DT}}</span>
                        <span class="font-italic font-weight-bold">{{$t('status')+': '+item.STATUS}}</span>
                    </GwFlexBox>
                </v-card-text>
                <!-- <v-card-title class="text-h7 font-weight-bold" v-text=""></v-card-title>
                <v-card-subtitle class="font-italic font-weight-bold" v-text=""></v-card-subtitle>
                <v-card-subtitle class="font-italic font-weight-bold" v-text="$t('date')+': '+item.PROCESS_DT"></v-card-subtitle>
                <v-card-subtitle class="font-italic font-weight-bold" v-text="$t('status')+': '+item.STATUS"></v-card-subtitle> -->

            </v-card>
            <!-- <v-card class="rounded border border-2 border-info pa-2 card-body" >
                <h3 class="font-weight-bold">{{item.MENU_NAME}}</h3>
                <div class="d-inline-block">
                    <h4 class="">{{item.PROCESS_BY}}</h4>
                    <h5 class="font-italic">{{$t("date")}} &nbsp; {{item.PROCESS_DT}}</h5>
                </div>
                <span class="float-right display-5 opacity-5"><i class="fa fa-shopping-cart"></i></span>
            </v-card> -->
        </v-col>
    </v-row> 
    <v-row class="pa-2" dense v-show="btnType=='basic'?true:false">
        <v-col cols="3" sm="6" lg="3" class="pa-2" align="center" v-for="item in arrBasicConfig" :key="item.MENU_CD">
            <v-card :color="(item.COLOR=='0'?'#FFB6C1':'#98FB98')" height="130px" width="350px" @click="onClick(item.MENU_CD)" outlined shaped elevation="5" class="text-left font-weight-bold">
                <v-card-title class="text-h7 font-weight-bold pa-0 pl-3" v-text="item.MENU_NAME" :title="item.MENU_cd"></v-card-title>
                <v-card-text>
                    <GwFlexBox class="flex-column">
                        <span class="font-italic font-weight-bold"> </span>
                        <span class="font-italic font-weight-bold pt-5">{{$t('last_time_check')+': '+item.PROCESS_DT}}</span>
                        <span class="font-italic font-weight-bold"> </span>
                    </GwFlexBox>
                </v-card-text>
                <!-- <v-card-title class="text-h7 font-weight-bold" v-text=""></v-card-title>
                <v-card-subtitle class="font-italic font-weight-bold" v-text=""></v-card-subtitle>
                <v-card-subtitle class="font-italic font-weight-bold" v-text="$t('date')+': '+item.PROCESS_DT"></v-card-subtitle>
                <v-card-subtitle class="font-italic font-weight-bold" v-text="$t('status')+': '+item.STATUS"></v-card-subtitle> -->

            </v-card>
            <!-- <v-card class="rounded border border-2 border-info pa-2 card-body" >
                <h3 class="font-weight-bold">{{item.MENU_NAME}}</h3>
                <div class="d-inline-block">
                    <h4 class="">{{item.PROCESS_BY}}</h4>
                    <h5 class="font-italic">{{$t("date")}} &nbsp; {{item.PROCESS_DT}}</h5>
                </div>
                <span class="float-right display-5 opacity-5"><i class="fa fa-shopping-cart"></i></span>
            </v-card> -->
        </v-col>
    </v-row>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {

    },
    /*############### data ##########################*/
    data: () =>
        ({
            selCompany: "",
            cboCompany: [],
            selBizPlace: "",
            cboBizPlace: [],
            selFactory: "",
            cboFactory: [],
            dtMonth: "",
            arrDashBoard: [],
            arrBasicConfig: [],
            btnType: "process"
        }),
    /*############### created #######################*/
    async created() {
        console.clear();
        this.getCompany();
        this.initDashBoard();
    },
    /*############### watch ######################*/
    watch: {
        selCompany(val) {
            if (val) {
                this.getBizPlace();
            }
        },
        btnType(val) {
            if (val == "basic") {
                this.initBasicConfig()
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
        this.selCompany = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async getCompany() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.cboCompany = await this._dsoCall(dso_company_list, 'select', false)
            // this.selCompany = this.cboCompany[0].PK;
            this.getBizPlace();
        },
        async getBizPlace() {
            this.cboBizPlace = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selCompany, this.user.PK]
            }
            this.cboBizPlace = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.cboBizPlace.length > 0) {
                this.selBizPlace = this.cboBizPlace[0].PK;
            }
            this.cboFactory = [];
            const dso_cboFactory = {
                type: 'list',
                selpro: 'LG_SEL_4070080_FACTORY',
                para: [this.selCompany]
            }
            this.cboFactory = await this._dsoCall(dso_cboFactory, 'select', false)
            if (this.cboFactory.length > 0) {
                this.selFactory = this.cboFactory[0].PK;
            }

        },
        async initDashBoard() {
            const dso = {
                type: "process",
                updpro: "AC_PRO_6080000_DASHBOARD",
                para: [this.selCompany, this.selBizPlace, this.dtMonth, this.selFactory]
            };
            const result = await this._dsoCall(dso, "process", false);
            if (result != undefined && result) {
                this.arrDashBoard = result
            }
            // let nxt = 0;
            // while (nxt < 5) {
            //     let _arrDashBoard = {
            //         MENU_CD: "4070080",
            //         MENU_NAME: "Product Monthly Closing" + nxt,
            //         PROCESS_BY: "[vng-154] Đoàn Giàu",
            //         PROCESS_DT: "2022-10-25 11:25:45",
            //         PROCESS_MONTH: "202210"
            //     };
            //     this.arrDashBoard.push(_arrDashBoard);
            //     nxt++;
            // } 
            return this.arrDashBoard;
        },
        async initBasicConfig() {
            const dso = {
                type: "process",
                updpro: "AC_PRO_6080000_CONFIG_BASIC",
                para: [this.selCompany, this.selBizPlace, this.dtMonth, this.selFactory]
            };
            const result = await this._dsoCall(dso, "process", false);
            if (result != undefined && result) {
                this.arrBasicConfig = result
            }
            // let nxt = 0;
            // while (nxt < 5) {
            //     let _arrDashBoard = {
            //         MENU_CD: "4070080",
            //         MENU_NAME: "Product Monthly Closing" + nxt,
            //         PROCESS_BY: "[vng-154] Đoàn Giàu",
            //         PROCESS_DT: "2022-10-25 11:25:45",
            //         PROCESS_MONTH: "202210"
            //     };
            //     this.arrDashBoard.push(_arrDashBoard);
            //     nxt++;
            // } 
            return this.arrBasicConfig;
        },

        onClick(_formcode) {
            this._openFormInLayout(_formcode);
        }
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
