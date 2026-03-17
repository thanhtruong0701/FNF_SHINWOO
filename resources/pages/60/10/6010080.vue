<!--===[B][template]============================================================ [B][template]=========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense class="pa-2">
        <v-col cols="3">
            <BaseSelect outlined :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT" item-value="PK" />
        </v-col>
        <v-col cols="3">
            <BaseSelect outlined :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace" item-text="TEXT" item-value="PK" />
        </v-col>
        <v-col cols="3">
            <BaseInput outlined :label="$t('user_name')" v-model="txtTaxCD" readonly />
        </v-col>
        <v-col cols="2">
            <BaseInput outlined :label="$t('password')" v-model="txtPass" :type="'password'" mandatory />
        </v-col>
        <v-col cols="1">
            <div class="d-flex">
                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('SAVE')" :disabled="isProcessing" />
            </div>
        </v-col>
    </v-row>
    <!--===[B][include component tag]===-->
    <!--===[E][include component tag]===-->
</v-container>
<!--===[E][layout]===-->
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
/*===[E][import components address]==================*/
export default {

    layout: "default",
    middleware: "user",

    /*===[B][components]===================*/
    components: {},
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: "",
            selCompany: "",
            cboCompany: [],
            selBizPlace: "",
            cboBizPlace: [],
            txtTaxCD: "",
            txtPass: "",
            showPassword: false,
            dataInfo: null,
            dataParam: ["_rowstatus", "PK", "TCO_COMPANY_PK", "TCO_BUSPLACE_PK", "TAX_ID", "TAX_PW"],
        }),
    /*===[B][created]======================*/
    async created() {
        console.clear();
        this.dataInfo = this._initArray(this.dataParam);
        setTimeout(() => {
            this.getCommonCode("COMPANY");
        }, 100);
    },
    /*===[B][watch]========================*/
    watch: {
        selCompany(val) {
            if (val) {
                this.getCommonCode("BIZ_SEARCH");
            }
        },
        selBizPlace(val) {
            if (val) {
                let rtnBiz = this.cboBizPlace.find(x => x.PK = val);
                // console.log('[vng-154/dvg] > file: 6010080.vue:78 > selBizPlace > rtnBiz:', rtnBiz);
                this.txtTaxCD = rtnBiz.TAX_CD;
                //this.dataInfo.PK = "";
                setTimeout(() => {
                    this.dataInfo.TCO_COMPANY_PK = this.selCompany;
                    this.dataInfo.TCO_BUSPLACE_PK = val;
                    this.dataInfo.TAX_ID = this.txtTaxCD;
                    this.onClick("LOAD");
                }, 100);
            }
        },
    },
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
    },
    /*===[B][mounted]======================*/
    mounted() {
        //this.setDefaultTab(9000);
    },
    /*===[B][methods]======================*/
    methods: {
        /*===[B][initControl]==============*/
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
            }
            var _type = (obj == "COMPANY" || obj == "BIZ_SEARCH") ? 'dso' : (obj == "AMOUNT_TYPE" || obj == "LIST_OPTION") ? '' : 'com';
            const result = (_type == 'dso') ? await this._dsoCall(dso, "select", false, 'acntStyle') : (_type == 'com') ? await this._getCommonCode(Param, this.selCompany) : (_type == 'multi') ? await this._getCommonCode2(Param, this.selCompany) : [];
            if (result && result.length > 0) {
                switch (obj) {
                    case "COMPANY":
                        this.cboCompany = result;
                        this.selCompany = this.user.TCO_COMPANY_PK;
                        break;
                    case "BIZ_SEARCH":
                        this.cboBizPlace = result;
                        // console.log('[vng-154/dvg] > file: 6010080.vue:118 > getCommonCode > result:', result);
                        if (this.cboBizPlace.length > 0) {
                            this.selBizPlace = this.cboBizPlace[0].PK;
                            // this.txtTaxCD = this.cboBizPlace[0].TAX_CD;
                        }
                        break;
                }
            }
        },
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            switch (_action) {
                case 'SAVE':
                    if (this.txtPass == "") {
                        this.showNotification("warning", this.$t("pls_input_password"), "", 1000);
                        return;
                    }
                    if (this.txtPass != this.dataInfo.TAX_PW_CHK) {
                        this.dataInfo.TAX_PW = this._hashRPAmake(this.txtPass);
                        this.txtPass = this.dataInfo.TAX_PW;
                    }
                    if (this.dataInfo._rowstatus !== "I" && this.dataInfo._rowstatus !== "D") {
                        this.dataInfo._rowstatus = "U";
                    }
                    var dsocrtSave = {
                        type: "control",
                        selpro: "AC_SEL_6010080_01_NC",
                        updpro: "AC_UPD_6010080_01",
                        para1: [this.dataInfo.PK, this.dataInfo.TCO_COMPANY_PK, this.dataInfo.TCO_BUSPLACE_PK, this.dataInfo.TAX_ID],
                        elname: this.dataParam,
                        data: this.dataInfo
                    }
                    const rtndsocrtSave = await this._dsoCall(dsocrtSave, "update", true);
                    if (rtndsocrtSave) {
                        this.dataInfo = rtndsocrtSave;
                        this.txtPass = this.dataInfo.TAX_PW;
                    }
                    break;
                case 'LOAD':
                    this.txtPass = "";
                    var dsoCrtLoad = {
                        type: 'list',
                        selpro: 'AC_SEL_6010080_01_NC',
                        para: [this.dataInfo.PK, this.dataInfo.TCO_COMPANY_PK, this.dataInfo.TCO_BUSPLACE_PK, this.dataInfo.TAX_ID]
                    }
                    var rtndsocrtLoad = await this._dsoCall(dsoCrtLoad, 'select', false);
                    if (rtndsocrtLoad.length > 0) {
                        console.log('[vng-154/dvg] > file: 6010080.vue:175 > onClick > rtndsocrtLoad:', rtndsocrtLoad);
                        this.dataInfo = rtndsocrtLoad[0];
                        setTimeout(() => {
                            this.txtPass = rtndsocrtLoad[0].TAX_PW;
                        }, 100);
                    }
                    break;
            }
        },
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6010080 ]
[create][vng-154/dvg 2023.04.06 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
