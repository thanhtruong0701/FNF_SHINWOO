<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class=" pl-2 pt-2">
        <v-col cols="5" class="pl-2">
            <v-card class="pa-0">
                <v-row dense>
                    <v-col cols="12" align="right">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnOnSearch_MST')" :disabled="isProcessing" />
                            <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButton('btnAddNew_MST')" :disabled="isProcessing" />
                            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('btnSave_MST')" :disabled="isProcessing" />
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('btnDelete_MST')" :disabled="isProcessing" />
                        </div>
                    </v-col>
                </v-row>
                <v-row class="pl-5 pt-1">
                    <v-col cols="4" class="pl-3">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-value="PK" item-text="TEXT" />
                    </v-col>
                    <v-col cols="4" class="pl-3">
                        <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="4">
                        <BaseInput :label="$t('component_entry')" v-model="txtComponent_Entry" />
                    </v-col>
                </v-row>
                <v-row class="pl-4 pr-4 pt-1">
                    <DataGridView ref="grdMater" :max_height="limitHeight_MST" :header="[
                                {
                                    dataField: 'COMPONENT_ID',
                                    caption: this.$t('component_id'),
                                    allowEditing: true,
                                    width: '40'
                                },
                                {
                                    dataField: 'COMPONENT_NM',
                                    caption: this.$t('component_nm'),
                                    allowEditing: true,
                                },
                                {
                                    dataField: 'ACTIVE_YN',
                                    caption: this.$t('active_yn'),
                                    cellTemplate: 'checkbox',
                                    allowEditing: true,
                                },
                                {
                                    dataField: 'COMPONENT_TYPE',
                                    caption: this.$t('component_type'),
                                    lookup: { 
                                        dataSource: this.typeComponent, 
                                        displayExpr:'NAME', 
                                        valueExpr: 'CODE' 
                                    },
                                },
                                {
                                    dataField: 'REMARK',
                                    caption: this.$t('remark'),
                                    allowEditing: true,
                                },

                            ]" sel_procedure="AC_SEL_6080070_MST_NOCACHE" :filter_paras="[
                                this.txtComponent_Entry,
                                this.sel_Company, lstBizPlace
                            ]" upd_procedure="AC_UPD_6080070_MST" :update_paras="[
                                'PK',
                                'COMPONENT_ID',
                                'COMPONENT_NM',
                                'ACTIVE_YN',
                                'COMPONENT_TYPE',
                                'REMARK',
                                'TCO_COMPANY_PK',
                                'TCO_BUSPLACE_PK'
                                ]" select_mode="MultipleHideBox" :auto_load="false" @is_process="isProcessing = $event" @cellClick="onRowClick" />
                </v-row>
            </v-card>
        </v-col>
        <v-col cols="7" class="pl-5">
            <v-card class="pa-0">
                <v-row dense>
                    <v-col cols="12" align="right">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButton('btnAddNew_DTL')" :disabled="isProcessing" />
                            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('btnSave_DTL')" :disabled="isProcessing" />
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('btnDelete_DTL')" :disabled="isProcessing" />
                        </div>
                    </v-col>
                </v-row>
                <v-row class="pl-4 pr-4 pt-1">
                    <DataGridView ref="grdDetail" :max_height="limitHeight_DTL" :header="[
                                {
                                    dataField: 'COMPONENT_ID',
                                    caption: this.$t('component_id'),
                                    allowEditing: false,
                                    width: '80'
                                },
                                {
                                    dataField: 'COMPONENT_NM',
                                    caption: this.$t('component_nm'),
                                    allowEditing: false
                                },
                                {
                                    dataField: 'USE_YN',
                                    caption: this.$t('active_yn'),
                                    cellTemplate: 'checkbox',
                                    allowEditing: true,
                                },
                                {
                                    dataField: 'CODE_TYPE_ID',
                                    caption: this.$t('code_type_id'),
                                    allowEditing: true,
                                    width: '80'
                                },
                                {
                                    dataField: 'CODE_TYPE_NM',
                                    caption: this.$t('code_type_nm'),
                                    allowEditing: true
                                },
                                {
                                    dataField: 'CRT_DT',
                                    caption: this.$t('updated_by'),
                                    allowEditing: true,
                                    dataType: 'date',
                                    format: this.curLang.DATE_FORMAT,
                                    width: '100'
                                },
                                {
                                    dataField: 'REMARK',
                                    caption: this.$t('remark'),
                                    allowEditing: true,
                                    width: '120'
                                }
                            ]" sel_procedure="AC_SEL_6080070_DTL" :filter_paras="[
                                this.MST_PK
                            ]" upd_procedure="AC_UPD_6080070_DTL" :update_paras="[
                                'PK',
                                'TAC_CODE_GROUP_PK',
                                'TAC_COST_COMPONENT_PK',
                                ]" select_mode="MultipleHideBox" :auto_load="false" @is_process="isProcessing = $event" @cellDblClick="openDialog" />
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <code-group-dialog ref="refCodeGroup" :companyPK="l_tco_company_pk" :p_pk="l_component_pk" @returnCodeGroupDialog="mappingCodeGroupAdd"></code-group-dialog>
    <code-group-dialog ref="refCodeGroup2" :companyPK="l_tco_company_pk" @returnCodeGroupDialog="mappingCodeGroup"></code-group-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from '@/components/control/DatePicker';
import DateControl from '@/components/control/DateControl';
import NumberControl from '@/components/control/NumberControl.vue';
import CodeGroupDialog from '@/components/dialog/CodeGroupDialog';
import AccountDialog from "@/components/dialog/AccountDialog";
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
        NumberControl,
        'code-group-dialog': CodeGroupDialog,
        AccountDialog,
    },
    /*############### data ##########################*/
    data: () =>
        ({
            // grid Component
            sel_Company: "",
            cbo_Company: [],
            txtComponent_Entry: "",
            typeComponent: [],
            selectedDatas: null,
            // grid Detail
            l_component_pk: 0,
            l_tco_company_pk: 0,
            MST_PK: null, //pk grd master
            bizPlaceList: [],
            lstBizPlace: '',
        }),
    /*############### created #######################*/
    async created() {
        this.getListCodes();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            this.l_tco_company_pk = val;
            this.getBizPlace();
        },
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight_MST() {
            return this.windowHeight - 250
        },
        limitHeight_DTL() {
            return this.windowHeight - 190
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async getBizPlace() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.l_tco_company_pk, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async getListCodes() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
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

            const commoncode = await this._getCommonCode2(
                ["ACT00004"],
                0
            );
            this.typeComponent = commoncode[0];
            this.typeComponent.push({
                CODE: '',
                NAME: ""
            });
        },
        async onRowClick(item) {
            //console.log('[vng-154/dvg] > file: 6080070.vue > line 260 > onRowClick > item', item);
            this.l_component_pk = item.data.PK;
            this.MST_PK = item.data.PK;
            this.selectedDatas = {
                ...item.data
            };
            if (item.data != undefined && item.column.name != 'COMPONENT_TYPE') {
                this.l_component_pk = item.data.PK;
                this.MST_PK = item.data.PK;
                this.selectedDatas = {
                    ...item.data
                };
                await this.$refs.grdDetail.loadData();
            }
        },
        async onClickButton(obj) {
            switch (obj) {
                //Grid 1
                case 'btnOnSearch_MST':
                    this.$refs.grdMater.loadData();
                    break;
                case 'btnAddNew_MST':
                    this.$refs.grdMater.reRender();
                    this.$refs.grdMater.addRowStruct({
                        PK: this._uniqueID(),
                        COMPONENT_ID: "",
                        COMPONENT_NM: "",
                        ACTIVE_YN: "Y",
                        COMPONENT_TYPE: "",
                        REMARK: '',
                        TCO_COMPANY_PK: this.sel_Company,
                        TCO_BUSPLACE_PK :this.lstBizPlace
                    });
                    break;
                case 'btnSave_MST':
                    this.$refs.grdMater.saveData();
                    break;
                case 'btnDelete_MST':
                    this.$refs.grdMater.deleteRows();
                    break;
                    //Grid 2
                case 'btnAddNew_DTL':
                    if (this.MST_PK == 0 || this.MST_PK == '' || this.MST_PK == 'null') {
                        return this.showNotification(
                            "warning",
                            this.$t("PLS_CHOOSE_ONE_ROW_MASTER"),
                            "",
                            1000
                        );
                    }
                    this.$refs.grdDetail.reRender();
                    this.$refs.refCodeGroup.dialogIsShow = true;
                    break;
                case 'btnSave_DTL':
                    this.$refs.grdDetail.saveData();
                    break;
                case 'btnDelete_DTL':
                    this.$refs.grdDetail.deleteRows();
                    break;
            }
        },
        //grid new cost grp
        mappingCodeGroupAdd(item) {
            const e = {};
            e.PK = "";
            e.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
            e.TAC_COST_COMPONENT_PK = this.MST_PK;
            e.COMPONENT_ID = this.selectedDatas.COMPONENT_ID;
            e.COMPONENT_NM = this.selectedDatas.COMPONENT_NM;
            e.USE_YN = "Y";
            e.TAC_CODE_GROUP_PK = item.PK;
            e.CODE_TYPE_ID = item.CODE_TYPE_ID;
            e.CODE_TYPE_NM = item.CODE_TYPE_NM;
            e.CRT_DT = "",
                e.REMARK = "";
            this.$refs.grdDetail.addRowStruct(e)
        },
        //popup column
        openDialog(row) {
            console.log(row)
            this.itemClickRow = row;
            if (row.column.dataField == "CODE_TYPE_ID" || row.column.dataField == "CODE_TYPE_NM") {
                this.$refs.refCodeGroup2.dialogIsShow = true;
                this.selectedRow = {
                    ...row
                };
            }
        },
        mappingCodeGroup(item) {
            console.log(item)
            this.$refs.grdGroupDTL.setCellValue(
                "CODE_TYPE_ID",
                item.CODE_TYPE_ID,
                this.itemClickRow.data.PK
            );
            this.$refs.grdGroupDTL.setCellValue(
                "CODE_TYPE_NM",
                item.CODE_TYPE_NM,
                this.itemClickRow.data.PK
            );
            this.$refs.grdGroupDTL.setCellValue(
                "TAC_CODE_GROUP_PK",
                item.PK,
                this.itemClickRow.data.PK
            );
            this.$refs.grdGroupDTL.setValueColumnIfNull("TAC_ABPL_PK", item.PK);
            this.$refs.grdGroupDTL.setValueColumnIfNull("CODE_TYPE_ID", item.CODE_TYPE_ID);
            this.$refs.grdGroupDTL.setValueColumnIfNull("CODE_TYPE_NM", item.CODE_TYPE_NM);
        },
        /*-------openDialog ---------------*/
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
