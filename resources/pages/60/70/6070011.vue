<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class="pt-5">
        <v-col cols="4">
            <v-card>
                <v-row>
                    <v-col cols="10" class="pl-10">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" @change="onChangeCompany"/>
                    </v-col>
                </v-row>
                <v-row>
                    <v-col cols="10" class="pl-10">
                        <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" @change="onChangeBizPlace"/>
                    </v-col>
                </v-row>
            </v-card>
            <v-row dense></v-row>
            <v-row dense>
                <v-col cols="12">
                    <v-card v-resize="onResize" :disabled="isRendering" outlined class="overflow-y-80vh-container">
                        <v-card-text class="pa-0">
                            <!-- <v-slide-y-transition hide-on-leave> -->
                            <!-- <v-skeleton-loader type="list-item@10" v-if="!listTreeAcc.length"></v-skeleton-loader> -->
                            <v-treeview dense hoverable class="pointer flex-shrink-1 text-caption" :active.sync="active" item-key="PK" item-text="FA_NM" :items="listTreeAcc" item-children="childMenu" activatable transition return-object @update:active="onSelectAccNode">
                                <template v-slot:prepend="{ item, open }">
                                    <v-icon v-if="item.LEAF === 0">{{
                                  open ? "mdi-folder-plus" : "mdi-folder-plus"
                                }}</v-icon>
                                    <v-icon v-else>mdi-folder</v-icon>
                                </template>
                            </v-treeview>
                        </v-card-text>
                    </v-card>
                </v-col>
            </v-row>
        </v-col>
        <v-col cols="8" class="pl-5">
            <v-card>
                <v-row>
                    <v-col cols="12" class="pl-2">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="add_new" :btn_text="$t('add_new')" @onclick="onProcessConfirm('ADDNEW')" :disabled="isProcessing" />
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="false" @onclick="onProcessConfirm('DELETE')" />
                            <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="false" @onclick="onProcessConfirm('SAVE')" />
                            <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="this.DATA.PK==null || isProcessing" @onclick="onProcessConfirm('REPORT')" />
                        </div>
                    </v-col>
                </v-row>
            </v-card>
            <v-row no-gutters>
                <v-col cols="5" class="pt-5">
                    <BaseSelect :label="$t('company')" v-model="DATA.TCO_COMPANY_PK" :lstData="cbo_Company" item-text="TEXT" item-value="PK"/>
                </v-col>
                <v-col cols="5" class="pt-5 pl-5">
                    <BaseSelect :label="$t('biz_place')" v-model="DATA.TCO_BUSPLACE_PK" :lstData="bizPlaceList" item-text="TEXT" item-value="PK"/>
                </v-col>
            </v-row>

            <v-row no-gutters>
                <v-col cols="10" class="pt-3"> 
                    <BaseInput :label="$t('parent_name')" v-model="DATA.PARENT_ID"/>
                </v-col>
            </v-row>

            <v-row no-gutters>
                <v-col cols="10" class="pt-3">
                    <BaseInput :label="$t('group_id')" v-model="DATA.FACODE_ID"/>
                </v-col>
            </v-row> 
            <v-row no-gutters>
                 <v-col cols="10" class="pt-3">
                    <BaseInput :label="$t('group_name')" v-model="DATA.FACODE_NM"/>
                </v-col>
            </v-row> 
            <v-row no-gutters>
                <v-col cols="10" class="pt-3">
                    <BaseInput :label="$t('group_local_name')" v-model="DATA.FACODE_LNM"/>
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="10" class="pt-3">
                    <BaseInput :label="$t('group_foreign_name')" v-model="DATA.FACODE_FNM"/>
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="5" class="pt-3">
                    <BaseDatePicker :label="$t('start_date')" v-model="DATA.ST_DATE" default /> 
                </v-col>
                <v-col cols="5" class="pt-3 pl-5">
                    <BaseDatePicker :label="$t('end_date')" v-model="DATA.END_DATE" default /> 
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="10" class="pt-3">
                    <BaseInput :label="$t('remark')" v-model="DATA.DESCRIPTION"/>
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="10" class="pt-5">
                    <BaseSelect :label="$t('kind')" v-model="DATA.FA_KIND_CD" :lstData="lstkind" item-value="CODE" item-text="NAME" />
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="10" class="pt-3">
                    <BaseInput :label="$t('estimate_life')" v-model="DATA.FA_DEPR_YY"/>
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="7" class="pt-3">
                    <BaseInput :label="$t('asset_acc')" :placeholder="$t('doubleclick_to_get_data')" v-model="DATA.FA_AC_NM" @dblClick="On_Click('ASSET_ACC')">
                        <template v-slot:append>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="On_Click('ASSET_ACC')">mdi-window-restore</v-icon>
                                </template>
                                <span>{{ $t('show_item') }}</span>
                            </v-tooltip>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="DATA.TAC_ABACCTCODE_PK = '', DATA.FA_AC_NM = '', txt_AssetAC_cd = ''">mdi-eraser</v-icon>
                                </template>
                                <span>{{ $t('reset') }}</span>
                            </v-tooltip>
                        </template>
                    </BaseInput>
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="7" class="pt-3">
                    <BaseInput :label="$t('derp_acc')" :placeholder="$t('doubleclick_to_get_data')" v-model="DATA.DE_AC_NM" @dblClick="On_Click('DEPR_ACC')">
                        <template v-slot:append>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="On_Click('DEPR_ACC')">mdi-window-restore</v-icon>
                                </template>
                                <span>{{ $t('show_item') }}</span>
                            </v-tooltip>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="DATA.TAC_ABACCTCODE_PK_DEPR = '', DATA.DE_AC_NM = '', txt_DerpAC_cd =''">mdi-eraser</v-icon>
                                </template>
                                <span>{{ $t('reset') }}</span>
                            </v-tooltip>
                        </template>
                    </BaseInput>
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="7" class="pt-3">
                    <BaseInput :label="$t('derp_acc')" :placeholder="$t('doubleclick_to_get_data')" v-model="DATA.EX_AC_NM" @dblClick="On_Click('EXPE_ACC')">
                        <template v-slot:append>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="On_Click('EXPE_ACC')">mdi-window-restore</v-icon>
                                </template>
                                <span>{{ $t('show_item') }}</span>
                            </v-tooltip>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="DATA.TAC_ABACCTCODE_PK_EXPE = '', DATA.EX_AC_NM = '', txt_ExpeAC_cd =''">mdi-eraser</v-icon>
                                </template>
                                <span>{{ $t('reset') }}</span>
                            </v-tooltip>
                        </template>
                    </BaseInput>
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="5" class="pt-3">
                    <BaseSelect :label="$t('depr_method')" v-model="DATA.DEPR_TYPE" :lstData="cbo_DEPR_TYPE" item-value="CODE" item-text="NAME" />
                </v-col>
                <v-col cols="5" class="pt-3 pl-5">
                    <BaseInput :label="$t('st_rate')" v-model="DATA.FA_DEPR_ST_RATE" number="2" suffix="%"/>
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="5" class="pt-3">
                    <BaseInput :label="$t('factor')" v-model="DATA.FA_FACTOR" number="2" suffix="%"/>
                </v-col>
                <v-col cols="5" class="pt-3 pl-5">
                    <BaseInput :label="$t('rate')" v-model="DATA.FA_DEPR_RATE" number="2" suffix="%"/>
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <v-row no-gutters>
        <v-col cols="12">
        </v-col>
    </v-row>
    <confirm-dialog ref="dlg_IDU" @onConfirm="onProcess()"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <dynamic-dialog ref="dlg_ACC" :companyPK="sel_Company" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG_ACC"></dynamic-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from '@/components/control/DatePicker';
import DateControl from '@/components/control/DateControl';
import DynamicDialog from "@/components/dialog/DynamicDialog";
import AccountDialog from "@/components/dialog/AccountDialog";
import listToTree from "list-to-tree-lite"
import moment     from "moment";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        ConfirmDialog,
        AlertDialog,
        DatePicker,
        DateControl,
        DynamicDialog,
        AccountDialog
    },
    /*############### data ##########################*/
    data: () =>
        ({
            cbo_Company: [],
            sel_Company: 0,
            cbo_Company_1: [],
            sel_Company_1: 0,
            bizPlaceList :[],
            lstBizPlace : "",
            lstkind: [],
            sel_kind: "",
            selectedAccNode: [],
            listTreeAcc: [],
            isRendering: false,
            active: [],
            accPK: "",
            txt_AssetAC_cd: "",
            txt_DerpAC_cd: "",
            txt_ExpeAC_cd: "",
            l_tco_bsuplace_pk : [],
            cbo_DEPR_TYPE: [],

            actionDialog: false,
            actionProcess: '',

            dynamicHeader: [],
            codeLabel: "",
            nameLabel: "",
            dialogTitle: "",
            procedure: "",
            moreParas: null,
            autoSearch: false,
            action_dlg_acc: "AC1",

            selectedAccCodeEntry: [],
            param: ["_rowstatus", "PK", "TCO_COMPANY_PK", "TCO_BUSPLACE_PK","PARENT_ID", "FACODE_ID", "FACODE_NM", "FACODE_LNM", 
                    "FACODE_FNM", "ST_DATE", "END_DATE","DESCRIPTION", "PARENT_PK", "FA_KIND_CD", "TAC_ABACCTCODE_PK", "FA_AC_NM",
                    "TAC_ABACCTCODE_PK_DEPR", "DE_AC_NM", "TAC_ABACCTCODE_PK_EXPE", "EX_AC_NM", "FA_DEPR_YY", "DEPR_TYPE","FA_DEPR_ST_RATE",
                    "FA_FACTOR","FA_DEPR_RATE"
            ],
            DATA: null,
            btn_delete: false,
            btn_new: false,

        }),
    /*############### created #######################*/
    async created() {

        this.getListKind();
        this.getCompanyList();
        this.DATA = this._initArray(this.param);
        this.DATA.FA_DEPR_ST_RATE = 0;
        this.DATA.FA_FACTOR = 0;
        this.DATA.FA_DEPR_RATE = 0;
        self = this;
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
        const commoncode = await this._getCommonCode2(
        [ 
             "ACDF0060", //DEPR_METHOD
        ],
        this.selectedCompany
        );
        this.cbo_DEPR_TYPE = commoncode[0];
        //console.log(this.DATA);

    },
    /*############### watch ######################*/
    watch: {
        /* sel_Company(val)
               {
                  if(val)
                  {
                      this.on_search();
                  }
               }*/
        async "DATA.PK"(val) {
            if (val == 0) {
                this.DATA._rowstatus = "INSERT";
                this.btn_delete = true;

            } else {

                this.btn_delete = false;

            }
        }

    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeightt() {
            return this.windowHeight
        },
    },
    /*############### mounted #######################*/
    mounted() {
        const user = this.getUser;
        this.sel_Company = this.user.TCO_COMPANY_PK;
        this.DATA.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
        this.getBizPlace();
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
                this.cbo_Company_1 = result;
                this.sel_Company = this.cbo_Company[0].PK;
            } else {
                this.cbo_Company = [];
                this.cbo_Company_1 = [];
                this.sel_Company = "";
            }
           // this.getBizPlace();
        },
        /* Select Acc */
        onSelectAccNode() {
            if (!this.active.length) {
                this.selectedAccNode = [];
                this.DATA.PK = "";
            } else {
                this.selectedAccNode = {
                    ...this.active[0]
                };
                this.DATA.PK = this.selectedAccNode.PK;
                this.getAccountCodeByPK();
            }
        },

        /* */
        onChangeCompany() {
            this.getBizPlace();
            //this.getTreeViewList();
        },
        onChangeBizPlace() {
            this.getTreeViewList();
        },
        async getAccountCodeByPK() {
            const dso = {
                type: 'control',
                selpro: 'AC_SEL_6070010_ACC_ENTRY',
                para: [this.DATA.PK]
            }

            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                this.DATA = result;
            } else {
                /*this.selectedAccCodeEntry = [];
                this.fillDataAccDetails([]);*/
                //this.listItemAcc = [];
            }
        },
        /****************************Process****************************/
        onProcessConfirm(action) {

            this.actionProcess = action;
            this.actionDialog = true;
            var p_action = Number(this.DATA.PK) > 0 ? 'UPDATE' : 'INSERT';
            //console.log(this.active);
            if (!this.active.length && action != 'ADDNEW' && action == 'DELETE' && p_action == 'UPDATE') {
                this.$refs.alertDialog.showAlert("warning", "Warning", "PLS_CHOOSE_1_FIXED_ASSET");
                return;
            }
            switch (action) {
                case 'SAVE':
                    p_action = Number(this.DATA.PK) > 0 ? 'UPDATE' : 'INSERT';
                    //console.log(p_action);
                    this.ON_SAVE_CRT_POP(p_action)
                    // this.$refs.dlg_IDU.showConfirm(this.$t("do_you_want_to_save"),null,false); 
                    break;
                case 'DELETE':
                    this.$refs.dlg_IDU.showConfirm(this.$t("do_you_want_to_delete"), "warning");
                    break;
                case 'ADDNEW':
                    this.onProcess();
                    break;
                case 'REPORT':
                    this.onProcess();
                    break;
            }

        },
        onProcess() {
            if (this.actionProcess == 'ADDNEW') {
                //this.onAdd();
                    console.log(this.DATA.TCO_BUSPLACE_PK);
                if (!this.active.length) {
                    this.DATA = this._initArray(this.param);
                    this.DATA.PK = 0;
                    this.DATA.TCO_COMPANY_PK = this.sel_Company;
                    this.DATA.TCO_BUSPLACE_PK = this.lstBizPlace;
                    this.DATA.PARENT_PK = '';
                    this.DATA.PARENT_ID = '';
                    //   this.$refs.alertDialog.showAlert("warning", "Warning", "PLS_CHOOSE_1_FIXED_ASSET");
                    //   return;
                } else {
                    this.DATA = this._initArray(this.param);
                    this.DATA.PK = 0;
                    this.DATA.TCO_COMPANY_PK = this.sel_Company; 
                    this.DATA.TCO_BUSPLACE_PK = this.lstBizPlace;
                    this.DATA.PARENT_PK = this.active[0].PK;
                    this.DATA.PARENT_ID = this.active[0].FA_NM;

                }

            }
            // if (this.actionProcess === 'SAVE')
            // {
            //     var p_action = Number(this.DATA.PK)>0?'UPDATE':'INSERT';
            //     //console.log(p_action);
            //     this.ON_SAVE_CRT_POP(p_action)
            // }

            if (this.actionProcess === 'DELETE') {
                this.ON_SAVE_CRT_POP('DELETE')
            }

            if (this.actionProcess === 'REPORT') {
                this.OnPrint();
            }
        },
        /*********************List Kind*******************************/
        async getListKind() { 

            const user = this.user;
            const dso = {
                type: "list",
                selpro: "sys_sel_syco001_common_code",
                para: ["1", user.TCO_COMPANY_PK, "", "ACDF0010"]
            };
            const result = await this._getCommonCode("ACDF0010", this.sel_Company_1); //await this._dsoCall(dso, "select", false);
            if (result) {
                this.lstkind = result;
            } else {
                this.lstkind = [];
            }
        },

        /***************************POP up **********************************/
        On_Click(obj) {
            switch (obj) {
                case "ASSET_ACC":
                    this.DLG_ACC('AC1');
                    break;
                case "DEPR_ACC":
                    this.DLG_ACC('AC2');
                    break;
                case "EXPE_ACC":
                    this.DLG_ACC('AC3');
                    break;
            }
        },
        DLG_ACC(obj) {
            var header = [{
                    dataField: "AC_CODE",
                    caption: this.$t("code"),
                    width: 200
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("ac_code"),
                    width: 200
                },
                {
                    dataField: "ACC_NM",
                    caption: this.$t("acc_nm")
                }
            ];
            this.action_dlg_acc = obj;
            this.dialogTitle = this.$t("account");
            this.codeLabel = this.$t("ac_cd");
            this.nameLabel = this.$t("acc_name");
            this.dynamicHeader = header;
            this.procedure = "AC_SEL_GROUP_CODE";
            switch (obj) {
                case "AC1":
                    this.moreParas = ["A", "AF001"];
                    break;
                case "AC2":
                    this.moreParas = ["A", "AD001"];
                    break;
                case "AC3":
                    this.moreParas = ["A", "AE002"];
                    break;

            }
            this.autoSearch = true;
            this.$refs.dlg_ACC.dialogIsShow = true;
        },
        CallBack_DLG_ACC(item) {
            switch (this.action_dlg_acc) {
                case 'AC1':
                    this.DATA.FA_AC_NM = item.AC_CD + " - " + item.ACC_NM;
                    this.txt_AssetAC_cd = item.AC_CD;
                    this.DATA.TAC_ABACCTCODE_PK = item.TAC_ABACCTCODE_PK;
                    break;
                case 'AC2':
                    this.DATA.DE_AC_NM = item.AC_CD + " - " + item.ACC_NM;
                    this.txt_DerpAc_cd = item.AC_CD;
                    this.DATA.TAC_ABACCTCODE_PK_DEPR = item.TAC_ABACCTCODE_PK;
                    break;
                case 'AC3':
                    this.DATA.EX_AC_NM = item.AC_CD + " - " + item.ACC_NM;
                    this.txt_ExpeAC_cd = item.AC_CD;
                    this.DATA.TAC_ABACCTCODE_PK_EXPE = item.TAC_ABACCTCODE_PK;
                    break;
            }
        },
        async ON_SAVE_CRT_POP(p_action) {
            this.DATA._rowstatus = p_action;

            const dso = {
                type: 'control',
                selpro: 'AC_SEL_6070010_ACC_ENTRY',
                updpro: 'AC_UPD_6070010_ACC_ENTRY',
                para: [this.DATA.PK],
                elname: this.param,
                data: this.DATA
            }
            //console.log(dso);
            const result = await this._dsoCall(dso, 'update', true);
            if (result) {
                if (p_action == "UPDATE" || p_action == "INSERT") {
                    this.DATA = result;
                    this.getTreeViewList();
                } else {
                    this.DATA = result;
                    this.getTreeViewList();
                    this.DATA = this._initArray(this.param);
                    this.active = [];
                    this.action = null;
                }

            }
        },
         async OnPrint() 
            {
                let p_param = [this.sel_Company, this.DATA.PK];
                let report_path = "";
                let report_name = "";
                let excel = [];
                var Company_info      = this.cbo_Company.find(x => x.PK == this.sel_Company); 
                let l_company = Company_info.TEXT;
                let l_address = Company_info.ADDR1;

                report_path ="report/60/70/rpt_6070010_FIXED_ASSET_GROUP.xlsx";
                report_name ="rpt_6070010_FIXED_ASSET_GROUP" + "_" +this.user.USER_ID+".xlsx"; 
                let l_print_date = "PRINT DATE : " + moment().format("DD/MM/YYYY");
                    excel = [
                        //sheet1
                        {
                        sheet: 1,
                        insertRange: [
                            { range: "A1:V3", data: { COMPANY : l_company, ADDRESS : l_address, PRINF_DATE : l_print_date}},//header
                        ],
                        insertRows: [
                            {
                            startRow: 6,
                                proc: "AC_RPT_6070010_ACC_ENTRY",
                                params: [...p_param],
                            },
                        ],
                        },
                    ];

                    if (!report_path) {
                        this.showNotification(
                        "danger",
                        this.$t("please_select_report"),
                        "",
                        4000
                    );
                    return;
                }
                const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
                    if(res && res.size > 0){
                        this._ExcelSaveAs(res, report_name); 
                    } else {
                        this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
                    }
                    this.isProcessing = false;
            },
         /******Biz Place******* */
        async getBizPlace(){
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                                type: 'list',
                                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                                para: [this.sel_Company, this.user.PK]
                                }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if(this.bizPlaceList.length > 0)
            {
                this.DATA.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
            else{
                this.DATA.TCO_BUSPLACE_PK = [];
                this.lstBizPlace = [];
            }
            this.getTreeViewList();
        },
        /*********************get Tree View List*******************************/
        async getTreeViewList() {
            const dso = {
                type: 'list',
                selpro: 'AC_SEL_6070010_ACCTREEVIEW',
                para: [this.sel_Company, this.lstBizPlace]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                this.listTreeAcc = listToTree(result, {
                    idKey: 'PK',
                    parentKey: 'P_PK',
                    childrenKey: 'childMenu'
                })

            } else {
                this.listTreeAcc = []
                this.active = [];
            }
        },
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
