<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense class="pt-2">
        <v-col cols="7" class="pl-5 pr-5">
            <v-row dense>
                <v-col cols="5">
                    <BaseDatePicker :label="$t('joined_date_fr')" v-model="dtJoinDateFrom"   />
                </v-col>
                <v-col cols="5">
                    <BaseDatePicker :label="$t('joined_date_to')" v-model="dtJoinDateTo" default />
                </v-col>
                <v-col cols="2">
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('grdSearch')" :disabled="isProcessing" />
                    </div>
                </v-col>
                <v-col cols="12">
                    <BaseInput :label="$t('company')" v-model="dataInfo.txtCompanyInfo" />
                </v-col>
                <v-col cols="12" class="pt-2">
                    <DataGridView ref="grdSearch" @cellClick="cellClickGrid" select_mode="Single" :filterRow="true" :max_height="grdInitHeight" :header="grdHeader" :sel_procedure="grdProcSel" :filter_paras="grdFilterParas" />
                </v-col>
            </v-row>

        </v-col>
        <v-col cols="4">
            <v-row dence>
                <v-spacer></v-spacer>
                <div class="d-flex">
                    <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClick('crtNew')" :disabled="isProcessing" />
                    <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('crtSave')" :disabled="isProcessing" />
                    <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('crtDelete')" :disabled="isProcessing" />
                </div>
            </v-row>
            <v-row dence>
                <v-col cols="5">
                    <BaseInput :label="$t('wb_company_id')" v-model="dataInfo.WB_PK" mandatory />
                </v-col>
                <v-col cols="7">
                    <BaseInput :label="$t('wb_company_name')" v-model="dataInfo.WB_COMPANY_NAME" mandatory />
                </v-col>
                <v-col cols="6">
                    <BaseInput :label="$t('tax_id')" v-model="dataInfo.TAX_ID" mandatory />
                </v-col>
                <v-col cols="6">
                    <BaseCheckbox :label="$t('active')" v-model="dataInfo.USE_YN" true-value="Y" false-value="N" />
                </v-col>
                <v-col cols="12">
                    <BaseInput :label="$t('gvas_company_mapping')" v-model="dataInfo.TES_COMPANY_NM" @dblClick="onPopupCompany" readonly>
                        <template v-slot:append>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="''">mdi-window-restore</v-icon>
                                </template>
                            </v-tooltip>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="dataInfo.TES_COMPANY_PK = '', dataInfo.TES_COMPANY_NM = ''">mdi-eraser</v-icon>
                                </template>
                            </v-tooltip>
                        </template>
                    </BaseInput>
                </v-col>

                <v-col cols="6">
                    <BaseDatePicker :label="$t('start_date')" v-model="dataInfo.ST_DATE" />
                </v-col>
                <v-col cols="6">
                    <BaseDatePicker :label="$t('end_date')" v-model="dataInfo.END_DATE" />
                </v-col>
                <v-col cols="6">
                    <BaseInput :label="$t('user_id')" v-model="dataInfo.USER_ID" mandatory />
                </v-col>
                <v-col cols="6">
                    <BaseInput :label="$t('password')" v-model="dataInfo.USER_PW_ENCRYPT" clearable :type="showPassword ? 'text' : 'password'" mandatory>
                        <!-- <template v-slot:append> @click="showPassword = !showPassword"
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="showPassword = !showPassword, btnpass=showPassword ? 'mdi-eye' : 'mdi-eye-off'">{{btnpass}}</v-icon>
                                </template>
                            </v-tooltip>
                        </template> -->
                    </BaseInput>
                </v-col>
                <v-col cols="6">
                    <BaseSelect :label="$t('products')" v-model="dataInfo.PRODUCTS" :lstData="cboWabookProducts" item-text="CODE_NM" item-value="CODE" />
                </v-col>
                <v-col cols="6">
                    <BaseSelect :label="$t('schedule_type')" v-model="selScheduleType" :lstData="cboScheduleType" item-text="NAME" item-value="CODE" multiple />
                </v-col>
                <v-col cols="12">
                    <div class="d-flex">
                        <BaseCheckbox :label="$t('mon')" v-model="dataInfo.MON" true-value="Y" false-value="N" /> &nbsp; &nbsp;&nbsp; &nbsp;
                        <BaseCheckbox :label="$t('tue')" v-model="dataInfo.TUE" true-value="Y" false-value="N" /> &nbsp; &nbsp;&nbsp; &nbsp;
                        <BaseCheckbox :label="$t('wed')" v-model="dataInfo.WED" true-value="Y" false-value="N" /> &nbsp; &nbsp;&nbsp; &nbsp;
                        <BaseCheckbox :label="$t('thu')" v-model="dataInfo.THU" true-value="Y" false-value="N" /> &nbsp; &nbsp;&nbsp; &nbsp;
                        <BaseCheckbox :label="$t('fri')" v-model="dataInfo.FRI" true-value="Y" false-value="N" /> &nbsp; &nbsp;&nbsp; &nbsp;
                        <BaseCheckbox :label="$t('sat')" v-model="dataInfo.SAT" true-value="Y" false-value="N" /> &nbsp; &nbsp;&nbsp; &nbsp;
                        <BaseCheckbox :label="$t('sun')" v-model="dataInfo.SUN" true-value="Y" false-value="N" />
                    </div>
                </v-col>
                <v-col cols="12">
                    <BaseInput :label="$t('flow_project_id')" v-model="dataInfo.FLOW_PROJECTID" />
                </v-col>
            </v-row>
        </v-col>
        <v-col cols="1" />
    </v-row>
    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <GwLoading :visible="gwLoading" />
    <!--===[E][include component tag]===-->
    <company-dialog v-if="companyDialog" @closeCompanyDialog="companyDialog = false" @returnCompanyInfo="mappingCompany"></company-dialog>
</v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
/*===[E][import components address]==================*/
import CompanyDialog from "@/components/dialog/CompanyDialog";

export default {
    /*===[B][components]===================*/
    components: {
        CompanyDialog
    },
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: "",
            gwLoading: false,
            txtCompanyInfo: "",
            dtJoinDateFrom: "",
            dtJoinDateTo: "",
            dataInfo: null,
            dataParam: ["_rowstatus", "PK", "WB_PK", "WB_COMPANY_NAME", "USER_ID", "USER_PW", "USER_PW2", "TAX_ID", "TES_COMPANY_NM",
                "TAX_PW", "TAX_PW2", "SCHEDULE_TYPE", "MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN", "EXCEL_YN",
                "USE_YN", "ST_DATE", "END_DATE", "TES_COMPANY_PK", "FLOW_PROJECTID", "PRODUCTS"
            ],
            selScheduleType: [""],
            showPassword: false,
            btnpass: 'mdi-eye-off',
            companyDialog: false,
            cboWabookProducts: [],
            selWabookProducts: "",
            cboScheduleType: []
        }),
    /*===[B][created]======================*/
    async created() {
        console.clear();
        this.dataInfo = this._initArray(this.dataParam);
        this.dataInfo.USER_ID = "";
        this.dataInfo.USER_PW = "";
        this.getcommoncode("SCHEDULE_RPA");
        this.getcommoncode("WABOOK_PRODUCTS");

    },
    /*===[B][watch]========================*/
    watch: {
        selScheduleType(val) {
            // console.log('[vng-154/dvg] > file: 6097110.vue:136 > selScheduleType > val', val);
        }
    },
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        initHeight() {
            return this._calculateHeight(this.formContainerHeight, 65);
        },
        grdInitHeight() {
            let _grdInitHeight = this.initHeight;
            return _grdInitHeight;
        },
        grdProcSel() {
            const _grdProcSel = 'AC_SEL_6097110_NOCACHE';
            return _grdProcSel;
        },
        grdFilterParas() {
            const _grdFilterParas = [this.dtJoinDateFrom, this.dtJoinDateTo, this.txtCompanyInfo, '', '', '', ''];
            return _grdFilterParas;
        },
        grdHeader() {
            const _grdHeader = [{
                dataField: "WB_PK",
                caption: this.$t("conpany_id"),
                width: "auto",
                allowEditing: false,
            }, {
                dataField: "WB_COMPANY_NAME",
                caption: this.$t("wb_company_name"),
                width: "auto",
                allowEditing: false,
            }, {
                dataField: "TAX_ID",
                caption: this.$t("tax_id"),
                width: "auto",
                allowEditing: false,
            }, ];
            return _grdHeader;
        },
        // cboScheduleType() {
        //     var _cboScheduleType = [{
        //         CODE: '',
        //         NAME: ""
        //     }, {
        //         CODE: 'A',
        //         NAME: this.$t('a')
        //     }, {
        //         CODE: 'B',
        //         NAME: this.$t('b')
        //     }, {
        //         CODE: 'C',
        //         NAME: this.$t('c')
        //     }]
        //     return _cboScheduleType;
        // }
    },
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        async getcommoncode(obj) {
            var Param = [];
            var dsoCommcode = {};
            switch (obj) {
                case "SCHEDULE_RPA":
                    Param = ["ACJS0440"]
                    break;
                case "WABOOK_PRODUCTS":
                    Param = ["ACJS0450"]
                    break;
            }
            const rtnCommcode = (obj == 'COMPANY') ? [[]] : (obj == 'BIZPLACE') ? await this._dsoCall(dsoCommcode, "select", false) : await this._getCommonCode2(Param, ''); 
            if (rtnCommcode[0].length > 0) { 
                switch (obj) {
                    case "SCHEDULE_RPA":
                        this.cboScheduleType = rtnCommcode[0];
                        this.cboScheduleType.unshift({
                            CODE: '',
                            NAME: ""
                        });
                        break;
                    case "WABOOK_PRODUCTS":
                        this.cboWabookProducts = rtnCommcode[0]; 
                        this.cboWabookProducts.unshift({
                            CODE: '',
                            CODE_NM: ""
                        });
                        break;
                }
            }
        },
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            try {
                this.actClick = _action;
                switch (_action) {
                    case 'grdSearch':
                        this.$refs.grdSearch.loadData();
                        break;
                    case 'crtLoad':
                        var dsoCrtLoad = {
                            type: 'list',
                            selpro: 'AC_SEL_6097110_LOAD_NOCACHE',
                            para: [_obj]
                        }
                        var rtnCrtLoad = await this._dsoCall(dsoCrtLoad, 'select', false)
                        //console.log('[vng-154/dvg] > file: 6097110.vue:192 > onClick > rtnCrtLoad', rtnCrtLoad);
                        this.dataInfo = rtnCrtLoad.length > 0 ? rtnCrtLoad[0] : [];
                        if (rtnCrtLoad.length > 0 > 0) {
                            let arr = [...rtnCrtLoad[0].SCHEDULE_TYPE];
                            // console.log('[vng-154/dvg] > file: 6097110.vue:230 > onClick > arr', arr);
                            this.selScheduleType = arr;
                            if (this.dataInfo.USER_PW == this.dataInfo.USER_PW2) {
                                this.dataInfo.USER_PW2 = this._hashRPAmake(this.dataInfo.USER_PW);
                                this.dataInfo.USER_PW_ENCRYPT = this.dataInfo.USER_PW2;
                            }
                            // console.log('[vng-154/dvg] > file: 6097110.vue:232 > onClick > this.selScheduleType', this.selScheduleType);
                        }
                        break;
                    case 'crtSave':
                        this.dataInfo.SCHEDULE_TYPE = this.selScheduleType.join(',');
                        if (this.dataInfo._rowstatus !== "i" && this.dataInfo._rowstatus !== "d") {
                            this.dataInfo._rowstatus = "u";
                        }
                        this.dataInfo.USER_PW = this.dataInfo.USER_PW_ENCRYPT != this.dataInfo.USER_PW2 ? this.dataInfo.USER_PW_ENCRYPT : this.dataInfo.USER_PW;
                        this.dataInfo.USER_PW2 = this.dataInfo.USER_PW_ENCRYPT != this.dataInfo.USER_PW2 ? this._hashRPAmake(this.dataInfo.USER_PW) : this.dataInfo.USER_PW2;
                        // console.log('[vng-154/dvg] > file: 6097110.vue:243 > onClick > this.dataInfo.USER_PW2:', this.dataInfo.USER_PW2);
                        // console.log('[vng-154/dvg] > file: 6097110.vue:243 > onClick > this.dataInfo._hashRPAverify:', this._hashRPAverify(this.dataInfo.USER_PW2));
                        this.dataInfo.TAX_PW2 = this.dataInfo.TAX_PW ? this._hashRPAmake(this.dataInfo.TAX_PW) : '';
                        var dsocrtSave = {
                            type: "control",
                            selpro: "AC_SEL_6097110_LOAD_NOCACHE",
                            updpro: "AC_UPD_6097110",
                            para: [this.dataInfo.PK],
                            elname: this.dataParam,
                            data: this.dataInfo
                        }
                        const result = await this._dsoCall(dsocrtSave, "update", true);
                        // console.log('[vng-154/dvg] > file: 6097110.vue:256 > onClick > result:', result);
                        if (result && result.PK) {
                            this.dataInfo = result;
                        }
                        break;
                    case 'crtNew':
                        this.initMasterData();
                        break;
                }
            } catch (e) {

                this.gwLoading = false;
            }
            this.gwLoading = false;
        },
        /*===[B][Envent Grid]==============*/

        cellClickGrid(row) {
            if (row.rowType == "data") {
                this.gwLoading = true;
                this.onClick('crtLoad', row.data.PK);
            }
        },
        onPopupCompany() {
            this.companyDialog = true;
        },
        mappingCompany(item) {
            if (item) {
                this.dataInfo.TES_COMPANY_PK = item.PK;
                this.dataInfo.TES_COMPANY_NM = `[` + item.PARTNER_ID + `] ` + item.PARTNER_NAME;
            }

        },
        initMasterData() {
            this.dataInfo = {
                _rowstatus: "i",
                PK: "",
                WB_COMPANY_ID: "",
                WB_COMPANY_NAME: "",
                TES_COMPANY_NM: "",
                TES_COMPANY_PK: "",
                USE_YN: "",
                ST_DATE: "",
                END_DATE: "",
                USER_ID: "",
                USER_PW: "",
                SCHEDULE_TYPE: "",
                MON: "",
                TUE: "",
                WEB: "",
                THU: "",
                FRI: "",
                SAT: "",
                SUN: "",
                TAX_ID: ""
            };
        },
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6097110 Account Management]
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
