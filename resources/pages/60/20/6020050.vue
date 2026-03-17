<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pa-1">
        <v-col cols="12">
            <v-card>
                <v-row dense class="pa-2">
                    <v-col cols="3">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('bank_code_name')" v-model="txt_bank" @dblClick="onClick('BANK')">
                            <template v-slot:append>
                                <div class="d-flex">
                                    <BaseIcon icon_size icon_type="popup" @click="onClick('BANK')" class="mr-2" />
                                    <BaseIcon icon_size icon_type="reset" @click="txt_bank=''" />
                                </div>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('region_name')" v-model="sel_Region" :lstData="cbo_Region" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
                    </v-col>
                    <v-col cols="2">
                        {{lbl_record}}
                    </v-col>
                    <v-spacer />
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onClick('SEARCH')" />
                    </div>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridBank" :max_height="gridHeight" select_mode="Single" :header="[{ dataField: 'BANK_CODE', caption: this.$t('bank_code'), width: 200 },
                        { dataField: 'BANK_NAME', caption: this.$t('bank_name'), width: 200 },
                        { dataField: 'SHORT_NAME',  caption: this.$t('short_nm') },
                        { dataField: 'REGION_NAME', caption: this.$t('region_nm') },
                        { dataField: 'FBANK_NAME',  caption: this.$t('bank_fname') },
                        { dataField: 'SHORT_FBANK_NAME', caption: this.$t('short_fname') },
                        { dataField: 'TRANS_TYPE', caption: this.$t('trans_type') }
                        ]" sel_procedure="AC_SEL_6020050_01" @setDataSource="Grd_AfterLoad" :filter_paras="[sel_Company, txt_bank, sel_Region]" />
        </v-col>
    </v-row>

    <alert-dialog ref="alertDialog"></alert-dialog>
    <dynamic-dialog ref="dlg_pop" :companyPK="sel_Company" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :listLabel="listLabel" :listData="listData" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"></dynamic-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import AlertDialog from "@/components/dialog/AlertDialog";
import DynamicDialog from "@/components/dialog/DynamicDialog";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        AlertDialog,
        DynamicDialog
    },
    /*############### data ##########################*/
    data: () =>
        ({
            dynamicHeader: [],
            listLabel: "",
            listData: [],
            codeLabel: "",
            nameLabel: "",
            dialogTitle: "",
            procedure: "",
            moreParas: null,
            autoSearch: false,
            action_dlg: "",

            btnSearch: false,
            btnPrint: false,
            action_dlg: "",
            cbo_Company: [],
            sel_Company: 0,
            cbo_Region: [],
            sel_Region: '',
            lbl_record: "0 record(s)",
            gridHeader: [],
            txt_bank: "",
            cboListData: [],

        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                this.getCommonCode('REGION');
            }
        },
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        gridHeight() {
            return this.windowHeight - 220
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
                this.sel_Company = this.cbo_Company[0].PK;
            } else {
                this.cbo_Company = [];
                this.sel_Company = "";
            }
        },
        async getCommonCode(obj) {
            var dso
            switch (obj) {
                case "REGION":
                    dso = {
                        type: 'list',
                        selpro: 'AC_SEL_BANK_CODE_LIST',
                        para: [this.sel_Company]
                    };
                    break;
            }
            const result = await this._dsoCall(dso, "select", false); //await this._getCommonCode(this.Param, this.sel_Company);
            if (result != undefined && result) {
                switch (obj) {
                    case "REGION":
                        this.cbo_Region = result;
                        this.cboListData = [{PK:"",TEXT:this.$t("All")}];
                        for(let i = 0; i <result.length; i++)
                        {
                            var arr = {PK:result[i].TEXT,TEXT:result[i].TEXT};
                            this.cboListData.push(arr)
                        }
                        break;
                }
            }

        },
        onClick(obj) {
            this.action_dlg = obj;
            switch (obj) {
                case "SEARCH":
                    this.$refs.gridBank.loadData();
                    break;
                case "BANK":
                    this.DLG_POP("BANK");
                    break;
            }
        },
        DLG_POP(obj) {
            var header = [{
                    dataField: "BANK_CODE",
                    caption: this.$t("bank_code"),
                    width: 200
                },
                {
                    dataField: "BANK_NAME",
                    caption: this.$t("bank_name"),
                    width: 200
                },
                {
                    dataField: "SHORT_NAME",
                    caption: this.$t("short_nm")
                },
                {
                    dataField: "REGION_NAME",
                    caption: this.$t("region_nm")
                },
                {
                    dataField: "FBANK_NAME",
                    caption: this.$t("bank_fname")
                },
                {
                    dataField: "SHORT_FBANK_NAME",
                    caption: this.$t("short_fname")
                },
                {
                    dataField: "TRANS_TYPE",
                    caption: this.$t("trans_type")
                }
            ];
            this.action_dlg = obj;
            this.dialogTitle = this.$t("bank_code_list");
            this.codeLabel = this.$t("bank_code");
            this.nameLabel = this.$t("bank_name");
            this.dynamicHeader = header;
            this.procedure = "AC_SEL_BANK_CODE_POPUP";
            this.moreParas = null;
            this.listLabel = "region_name";
            this.listData = this.cboListData;
            switch (obj) {
                case "BANK":
                    this.procedure = "AC_SEL_BANK_CODE_POPUP";
                    break;
            }
            this.autoSearch = true;
            this.$refs.dlg_pop.dialogIsShow = true;
        },
        CallBack_DLG(item) {
            switch (this.action_dlg) {
                case "BANK":
                    this.txt_bank = `${item.BANK_CODE}`;
                    break;
            }
        },
        Grd_AfterLoad(e) {
            this.lbl_record = "" + this.$refs.gridBank.getDataSource().length + " record(s)";
        },
        // async onReport() { 
        //     var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
        //     var report_info  =  this.cbo_Report.find(x => x.CODE == this.sel_Report);
        //     if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
        //         var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01/rpt6021050";
        //         this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
        //         return;
        //     }
        //     var NHUAN_YN = this.nam_nhuan(this.dt_Year)==true?'Y':'N';
        //     var param = [{
        //         P_RPT_ID: report_info.VAL1,
        //         P_RPT_URL: report_info.VAL2,
        //         P_RPT_FILE: report_info.VAL3,
        //         P_COMP_ID: company_info.PARTNER_ID,
        //         P_COMP_NM: company_info.TEXT,
        //         P_COMP_TAX: company_info.TAX_CODE,
        //         P_COMP_ADD: company_info.ADDR1,
        //         P_COMPANY: this.sel_Company,
        //         P_YEAR: this.dt_Year, 
        //         P_NHUAN_YN: NHUAN_YN
        //     }];
        //     var file_nm = report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
        //         }
        //     } catch (e) {
        //         this.showNotification("danger", e.message, "", 4000);
        //     }
        // }

    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
