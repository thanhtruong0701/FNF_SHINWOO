<template>
<v-container fluid class="pa-0">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card outlined tile>
                        <v-container fluid>
                            <v-row dense align="center" justify="space-between">
                                <!-- row 1 -->
                                <!-- Company -->
                                <v-col cols="2">
                                    <v-select outlined dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="selectedCompany" @change="changeCompany"></v-select>
                                </v-col>
                                <!-- Month -->
                                <v-col cols="3">
                                    <v-row dense align="center" justify="space-between" no-gutters>
                                        <v-col md="6">
                                            <date-control type="months" @returnValue="Month_fr = $event"></date-control>
                                        </v-col>
                                        <v-col md="6">
                                            <date-control type="months" @returnValue="Month_to = $event"></date-control>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <!-- pro_grp -->
                                <v-col cols="2">
                                    <v-select outlined dense hide-details item-value="CODE" item-text="NAME" :label="$t('pro_grp')" :items="proGrpList" v-model="lstProGrp" @change="search"></v-select>
                                </v-col>
                                <!-- line_grp -->
                                <v-col cols="2">
                                    <v-select outlined dense hide-details item-value="CODE" item-text="NAME" :label="$t('line_grp')" :items="lineGrpList" v-model="lstLineGrp" @change="search"></v-select>
                                </v-col>
                                <!-- Biz Place -->
                                <v-col cols="3">
                                    <v-select outlined dense :rules="validationRule.require" hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                                </v-col>
                            </v-row>
                            <v-row dense>
                                <!-- row 2 -->
                                <!-- ware house -->
                                <v-col cols="2">
                                    <v-select outlined dense hide-details item-value="CODE" item-text="NAME" :label="$t('ware_house_type')" :items="wareHouseTypeList" v-model="lstWareHouseType" @change="onChangeWHType"></v-select>
                                </v-col>
                                <v-col cols="2">
                                    <v-select outlined dense hide-details item-value="CODE" item-text="NAME" :label="$t('ware_house')" :items="wareHouseList" v-model="lstWareHouse" @change="search"></v-select>
                                </v-col>
                                <!-- Transaction  -->
                                <v-col cols="2">
                                    <v-select outlined dense hide-details item-value="CODE" item-text="NAME" :label="$t('in_out_type')" :items="inOutTypeList" v-model="lstInOutType" @change="search"></v-select>
                                </v-col>
                                <v-col cols="2">
                                    <v-select outlined dense hide-details item-value="CODE" item-text="NAME" :label="$t('tr_type')" :items="trTypeList" v-model="lstTrType" @change="search"></v-select>
                                </v-col>
                                 <v-col cols="4" class="py-2">
                                    <v-row dense align="center" justify="space-between" no-gutters>
                                        <v-col md="11">
                                           <div class="d-flex justify-end">
                                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search" /> 
                                                <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="onAdd"/>                                                                  
                                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onDelete"/>   
                                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing"  @onclick="onSave"/>   
                                            </div>
                                        </v-col>
                                        <v-col md="1">
                                            <v-btn text icon color="red lighten-2" @click="onShowFullDetails">
                                                <v-icon color="orange darken-2">{{ this.myIcon}}</v-icon>
                                            </v-btn>  
                                        </v-col>
                                    </v-row>
                                    
                                </v-col>        
                                <!-- <v-col cols="3" class="text-sm-right text-center">
                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="search">
                                        <v-icon>mdi-magnify</v-icon>
                                    </v-btn>
                                    <v-btn icon tile color="success" :disabled="isProcessing" @click="onAdd">
                                        <v-icon>mdi-plus-thick</v-icon>
                                    </v-btn>
                                    <v-btn icon depressed tile color="error" :disabled="isProcessing" @click="onDelete">
                                        <v-icon>mdi-delete-outline</v-icon>
                                    </v-btn>
                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSave">
                                        <v-icon>mdi-content-save</v-icon>
                                    </v-btn>
                                    <v-btn text icon color="red lighten-2" @click="onShowFullDetails">
                                        <v-icon color="orange darken-2">{{ this.myIcon}}</v-icon>
                                </v-col> -->
                            </v-row>
                            <v-row justify="start" v-if="showGridMaster">
                                <v-col cols="2"></v-col>
                                <v-col cols="4" class="pl-2">
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="9" class="pr-1">
                                            <v-text-field v-model="txtPL_D_PK" v-show="false"></v-text-field>
                                            <v-text-field outlined dense hide-details :label="$t('pl_cd_dedit')" @dblclick="openPLDialog('D')" v-model="txtPL_CD_D" :placeholder="$t('doubleclick_to_get_data')"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" lg="3" class="pl-1">
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onReset('1')">
                                                        <v-icon>mdi-eraser</v-icon>
                                                    </v-btn>
                                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFill('1')" v-on="on">
                                                        <v-icon>mdi-content-duplicate</v-icon>
                                                    </v-btn>
                                                </template>
                                                <span>{{ $t("fill", "common") }}</span>
                                            </v-tooltip>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols="4" class="pl-2">
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="9" class="pr-1">
                                            <v-text-field v-model="txtPL_C_PK" v-show="false"></v-text-field>
                                            <v-text-field outlined dense hide-details :label="$t('pl_cd_crebit')" @dblclick="openPLDialog('C')" v-model="txtPL_CD_C" :placeholder="$t('doubleclick_to_get_data')"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" lg="3" class="pl-1">
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onReset('2')">
                                                        <v-icon>mdi-eraser</v-icon>
                                                    </v-btn>
                                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFill('2')" v-on="on">
                                                        <v-icon>mdi-content-duplicate</v-icon>
                                                    </v-btn>
                                                </template>
                                                <span>{{ $t("fill", "common") }}</span>
                                            </v-tooltip>
                                        </v-col>
                                    </v-row>
                                </v-col>
                            </v-row>
                            <v-row justify="start" v-if="showGridMaster">
                                <v-col cols="2"></v-col>
                                <v-col cols="4" class="pl-2">
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="9" class="pr-1">
                                            <v-text-field v-model="txtAccount_D_PK" v-show="false"></v-text-field>
                                            <v-text-field outlined  dense hide-details readonly :label="$t('account_cd_debit')" @dblclick="openAccountDialog('D')" v-model="txtAccount_CD_D" :placeholder="$t('doubleclick_to_get_data')"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" lg="3" class="pl-1">
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onReset('3')">
                                                        <v-icon>mdi-eraser</v-icon>
                                                    </v-btn>
                                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFill('3')" v-on="on">
                                                        <v-icon>mdi-content-duplicate</v-icon>
                                                    </v-btn>
                                                </template>
                                                <span>{{ $t("fill", "common") }}</span>
                                            </v-tooltip>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols="4" class="pl-2">
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="9" class="pr-1">
                                            <v-text-field v-model="txtAccount_C_PK" v-show="false"></v-text-field>
                                            <v-text-field outlined dense hide-details readonly :label="$t('account_cd_crebit')" @dblclick="openAccountDialog('C')" v-model="txtAccount_CD_C" :placeholder="$t('doubleclick_to_get_data')"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" lg="3" class="pl-1">
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onReset('4')">
                                                        <v-icon>mdi-eraser</v-icon>
                                                    </v-btn>
                                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFill('4')" v-on="on">
                                                        <v-icon>mdi-content-duplicate</v-icon>
                                                    </v-btn>
                                                </template>
                                                <span>{{ $t("fill", "common") }}</span>
                                            </v-tooltip>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col lg="1" cols="12">
                                    <v-text-field v-model="lstCostYN" v-show="false"></v-text-field>
                                    <v-text-field v-model="lstSysYN" v-show="false"></v-text-field>
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row align="center" justify="center">
                <v-col cols="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                        <DataGridView ref="dataGrid" :header="Grdheaders" :auto_load="true" :filterRow="true" :max_height="limitHeight" @cellClick="selectionChanged" select_mode="Multiple" @onSelectionChanged="onSelectionChanged" sel_procedure="LG_SEL_6080020" upd_procedure="LG_UPD_6080020" :filter_paras="[
                this.selectedCompany,
                this.lstProGrp,
                this.lstWareHouseType,
                this.lstWareHouse,
                this.lstInOutType,
                this.lstTrType,
                this.lstLineGrp,
                this.Month_fr,
                this.Month_to,
                this.lstCostYN,
                this.lstSysYN,
                this.lstBizPlace]" :update_paras="[
                'PK',
                'TLG_IN_WAREHOUSE_PK',
                'ACC_WH_PK',
                'TLG_IT_ITEMGRP_PK',
                'TR_TYPE',
                'ACC_TR_TYPE',
                'SLIP_TYPE',
                'TLG_PB_WORK_PROCESS_PK',
                'DR_AC_CD',
                'CR_AC_CD',
                'D_TAC_ABPL_PK',
                'C_TAC_ABPL_PK',
                'REF_ITEM_GROUP_PK',
                'REF_WAREHOUSE_PK',
                'REF_ACC_WH_PK',
                'D_TAC_ABACCTCODE_PK',
                'C_TAC_ABACCTCODE_PK',
                'FROM_MONTH',
                'TO_MONTH',
                'COST_YN',
                'SYS_YN',
                'DESCRIPTION'
                ]" />
                        <!-- <DxDataGrid 
                column-resizing-mode="widget" 
                ref="dataGrid"
                :allow-column-resizing="true" 
                :cache-enabled="true" 
                :column-auto-width="$vuetify.breakpoint.smAndDown"
                :columns="headers" 
                :data-source="dataList" 
                :height="limitHeight" 
                :loadPanel="{ enabled: true, text: $t('is_loading') }" 
                :no-data-text="$t('no_data')"
                :onRowDblClick="onRowDblClick" 
                :paging="{ pageSize: dataList.length }"
                :selection="{ mode: 'single' }" 
                @rowClick="selectionChanged"
                @row-updated="checkUpdated"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                <DxEditing mode="cell" start-edit-action="dblClick"  :allow-updating="true"  />
                <template #active-template="{ data }">
                      <input class="mx-2" type="checkbox" :checked="data.value === 'Y' ? true : false"  @change="valueChanged($event.target.checked, data.column.dataField, data.data.PK)"> 
                  </template>
              </DxDataGrid> -->
                    </v-card>
                </v-col>
            </v-row>
        </v-col>
    </v-row>

    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <alert-dialog ref="alertDialog"></alert-dialog>
    <cost-center-dialog ref="refPLCenterDebit" :companyPK="selectedCompany" @returnData="mappingPLDebitCenter"></cost-center-dialog>
    <cost-center-dialog ref="refPLCenterCrebit" :companyPK="selectedCompany" @returnData="mappingPLCrebitCenter"></cost-center-dialog>
    <account-dialog ref="accountDebitDialog" @returnAccountInfo="getUppAccDebitDialog"></account-dialog>
    <account-dialog ref="accountCrebitDialog" @returnAccountInfo="getUppAccCrebitDialog"></account-dialog>
</v-container>
</template>

<script>
import moment from "moment"
import AccountDialog from "@/components/dialog/AccountDialog.vue";
import PlUnitDialog from "@/components/dialog/PlUnitDialog";
export default {
    layout: "default",
    middleware: "user",

    components: {
        DatePicker: () => import("@/components/control/DatePicker"),
        PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
        DateControl: () => import("@/components/control/DateControl"),
        PlUnitDialog,
        "account-dialog": AccountDialog,
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog")
    },

    data: () => ({
        companyList: [],
        selectedCompany: '',
        voucherTypeList: [],
        selectedVoucherType: '',
        seq: '',
        partnerPK: '',
        partner: '',
        dateFrom: '',
        dateTo: '',
        voucherNo: '',
        rbStatusList: [],
        selectedStatus: '2',
        reportLocationList: [],
        selectedReportLocation: '',
        rpPerson: '',
        description: '',
        descriptionLocal: '',
        languageList: [],
        selectedLang: '',
        depositNoList: [],
        selectedDepositNo: '',
        reportList: [],
        selectedReport: '',
        Month_fr: "",
        Month_to: "",
        dataList: [],
        seqArray: [],
        currentSeq: null,
        proGrpList: [],
        lstProGrp: "",
        lineGrpList: [],
        lstLineGrp: "",
        lstWareHouseType: "",
        wareHouseTypeList: [],
        wHTypeList: [],
        wareHouseList: [],
        lstWareHouse: "",
        inOutTypeList: [],
        lstInOutType: "",
        trTypeList: [],
        lstTrType: "",
        txtAccount_C_PK: "",
        txtAccount_CD_C: "",
        txtAccount_NM_C: "",
        txtPL_C_PK: '',
        txtPL_CD_C: '',
        txtPL_NM_C: '',
        txtPL_D_PK: '',
        txtPL_CD_D: '',
        txtPL_NM_D: '',
        txtAccount_D_PK: '',
        txtAccount_CD_D: '',
        txtAccount_NM_D: '',

        // txtPL_PK:'',
        // txtPL_CD:'',
        // txtPL_NM:'',
        // txtAccount_PK:'',
        // txtAccount_CD:'',
        // txtAccount_NM:'',
        showGridMaster: false,
        myIcon: 'mdi-arrow-down-bold-box-outline',
        selectedItemKeys: [],
        selectList: [],
        lstCostYN: '',
        lstSysYN: '',
        accTransNameList: [],
        slipTypeList: [],
        lstSlipType: '',
        plCenterList: [],
        bizPlaceList: [],
        lstBizPlace: '',
        //lstAccType:'',
        //lstplType: '',
        //accCDTypeList : [],
        //plTypeList :[],
    }),

    created() {
        this.getListCodes()
    },

    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            if (this.$vuetify.breakpoint.lgAndUp) {
                return this.formContainerHeight - 220
            } else if (this.$vuetify.breakpoint.mdAndDown && !this.$vuetify.breakpoint.xsOnly) {
                return this.formContainerHeight - 400
            } else {
                return
            }
        },
        // accCDTypeList() {
        //   return [
        //     { PK: "D", TEXT: this.$t("debit_account") },
        //     { PK: "C", TEXT: this.$t("credit_account") },
        //     { PK: "VAT", TEXT: this.$t("vat_account") },
        //     { PK: "AR", TEXT: this.$t("ar_account") },
        //     { PK: "REV", TEXT: this.$t("rev_account") },
        //     { PK: "ADV", TEXT: this.$t("adv_account") },
        //     { PK: "DR", TEXT: this.$t("dr_account") },
        //     { PK: "CR", TEXT: this.$t("cr_account") },
        //   ];
        //},
        // plTypeList() {
        //   return [
        //     { PK: "D", TEXT: this.$t("pl_cd") },
        //     { PK: "C", TEXT: this.$t("pl_cr") },
        //   ];
        // },
        Grdheaders() {
            return [{
                    dataField: "TLG_IN_WAREHOUSE_PK",
                    caption: this.$t("tlg_in_warehouse_pk"),
                    lookup: {
                        dataSource: this.wHTypeList,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                    width: "250"
                },
                {
                    dataField: "ACC_WH_PK",
                    caption: this.$t("acc_wh_pk"),
                    lookup: {
                        dataSource: this.wareHouseList,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                    width: "250"
                },
                {
                    dataField: "TLG_IT_ITEMGRP_PK",
                    caption: this.$t("tlg_it_itemgrp_pk"),
                    lookup: {
                        dataSource: this.proGrpList,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                    width: "200"
                },
                {
                    dataField: "TR_TYPE",
                    caption: this.$t("tr_type"),
                    lookup: {
                        dataSource: this.trTypeList,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                    width: "200"
                },
                {
                    dataField: "ACC_TR_TYPE",
                    caption: this.$t("acc_tr_type"),
                    lookup: {
                        dataSource: this.accTransNameList,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                    width: "200"
                },
                {
                    dataField: "SLIP_TYPE",
                    caption: this.$t("slip_type"),
                    lookup: {
                        dataSource: this.slipTypeList,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                    width: "200"
                },
                {
                    dataField: "TLG_PB_WORK_PROCESS_PK",
                    caption: this.$t("tlg_pb_work_process_pk"),
                    lookup: {
                        dataSource: this.lineGrpList,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                    width: "100"
                },
                {
                    dataField: "DR_AC_CD",
                    caption: this.$t("dr_ac_cd"),
                    width: "100"
                },
                {
                    dataField: "CR_AC_CD",
                    caption: this.$t("cr_ac_cd"),
                    width: "100"
                },
                {
                    dataField: "D_TAC_ABPL_PK",
                    caption: this.$t("d_tac_abpl_pk"),
                    lookup: {
                        dataSource: this.plCenterList,
                        displayExpr: 'NAME',
                        valueExpr: 'PK'
                    },
                    width: "100"
                },
                {
                    dataField: "C_TAC_ABPL_PK",
                    caption: this.$t("c_tac_abpl_pk"),
                    lookup: {
                        dataSource: this.plCenterList,
                        displayExpr: 'NAME',
                        valueExpr: 'PK'
                    },
                    width: "100"
                },
                {
                    dataField: "REF_ITEM_GROUP_PK",
                    caption: this.$t("ref_item_group_pk"),
                    lookup: {
                        dataSource: this.proGrpList,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                    width: "100"
                },
                {
                    dataField: "REF_WAREHOUSE_PK",
                    caption: this.$t("ref_warehouse_pk"),
                    lookup: {
                        dataSource: this.wHTypeList,
                        //dataSource: this.accTransNameList,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                    width: "100"
                },
                {
                    dataField: "REF_ACC_WH_PK",
                    caption: this.$t("ref_acc_wh_pk"),
                    lookup: {
                        //dataSource: this.accTransNameList, 
                        dataSource: this.wareHouseList,
                        displayExpr: 'NAME',
                        valueExpr: 'CODE'
                    },
                    width: "100"
                },
                {
                    dataField: "FROM_MONTH",
                    caption: this.$t("from_month"),
                    width: "100",
                    format: "MM-yyyy",
                    dataType: "date"
                },
                {
                    dataField: "TO_MONTH",
                    caption: this.$t("to_month"),
                    width: "100",
                    format: "MM-yyyy",
                    dataType: "date"
                },
                {
                    dataField: "COST_YN",
                    caption: this.$t("cost_yn"),
                    //dataType: "boolean",
                    //editCellTemplate: "active-template",
                    //cssClass: "cell-align-center",
                    cellTemplate: "checkbox",
                    alignment: "center",
                    width: "50"
                },
                {
                    dataField: "SYS_YN",
                    caption: this.$t("sys_yn"),
                    //dataType: "boolean",
                    cellTemplate: "checkbox",
                    //editCellTemplate: "active-template",
                    //cssClass: "cell-align-center",
                    alignment: "center",
                    width: "50"
                },
                {
                    dataField: "DESCRIPTION",
                    caption: this.$t("description"),
                    width: "100"
                }
            ]
        },
        // headers() {
        //   return [
        //     { dataField: "PK", caption: this.$t("pk"),width: "0" },		        //     { dataField: "TLG_IN_WAREHOUSE_PK", caption: this.$t("tlg_in_warehouse_pk"),
        //       lookup: { 
        //                 dataSource: this.wHTypeList, 
        //                 displayExpr:'NAME', 
        //                 valueExpr: 'CODE' 
        //                 }, 
        //     width: "300" },		        //     { dataField: "ACC_WH_PK", caption: this.$t("acc_wh_pk"),
        //        lookup: { 
        //                 dataSource: this.wareHouseList, 
        //                 displayExpr:'NAME', 
        //                 valueExpr: 'CODE' 
        //                 },
        //      width: "300"
        //     },		        //     { dataField: "TLG_IT_ITEMGRP_PK", caption: this.$t("tlg_it_itemgrp_pk"),
        //       lookup: { 
        //               dataSource: this.proGrpList, 
        //               displayExpr:'NAME', 
        //               valueExpr: 'CODE' 
        //               },
        //       width: "200" 
        //     },		        //     { dataField: "TR_TYPE", caption: this.$t("tr_type"), 
        //       lookup: { 
        //               dataSource: this.trTypeList, 
        //               displayExpr:'NAME', 
        //               valueExpr: 'CODE' 
        //               },
        //       width: "200" 
        //     },		        //     { dataField: "ACC_TR_TYPE", caption: this.$t("acc_tr_type"),
        //       lookup: { 
        //               dataSource: this.accTransNameList, 
        //               displayExpr:'NAME', 
        //               valueExpr: 'CODE' 
        //               },
        //       width: "200"  
        //     },		        //     { dataField: "SLIP_TYPE", caption: this.$t("slip_type"),
        //       lookup: { 
        //               dataSource: this.slipTypeList, 
        //               displayExpr:'NAME', 
        //               valueExpr: 'CODE' 
        //               },  
        //       width: "200"  
        //     },		        //     { dataField: "TLG_PB_WORK_PROCESS_PK", caption: this.$t("tlg_pb_work_process_pk"),
        //      lookup: { 
        //               dataSource: this.lineGrpList, 
        //               displayExpr:'NAME', 
        //               valueExpr: 'CODE' 
        //               },
        //       width: "100" 
        //     },		        //     { dataField: "DR_AC_CD", caption: this.$t("dr_ac_cd"),width: "100" },		        //     { dataField: "CR_AC_CD", caption: this.$t("cr_ac_cd"),width: "100" },		        //     { dataField: "DR_PL_CD", caption: this.$t("dr_pl_cd"),width: "0" },		        //     { dataField: "CR_PL_CD", caption: this.$t("cr_pl_cd"),width: "0" },		        //     { dataField: "D_TAC_ABPL_PK", caption: this.$t("d_tac_abpl_pk"), 
        //       lookup: { 
        //               dataSource: this.plCenterList, 
        //               displayExpr:'NAME', 
        //               valueExpr: 'PK' 
        //               },
        //       width: "100" },		        //     { dataField: "C_TAC_ABPL_PK", caption: this.$t("c_tac_abpl_pk"),
        //     lookup: { 
        //               dataSource: this.plCenterList, 
        //               displayExpr:'NAME', 
        //               valueExpr: 'PK' 
        //               },
        //     width: "100" },		        //     { dataField: "REF_ITEM_GROUP_PK", caption: this.$t("ref_item_group_pk"),
        //     lookup: { 
        //               dataSource: this.proGrpList, 
        //               displayExpr:'NAME', 
        //               valueExpr: 'CODE' 
        //               },
        //     width: "100"   
        //     },		        //     { dataField: "REF_WAREHOUSE_PK", caption: this.$t("ref_warehouse_pk"),
        //       lookup: { 
        //                 //dataSource: this.wareHouseList, 
        //                 dataSource: this.accTransNameList,
        //                 displayExpr:'NAME', 
        //                 valueExpr: 'CODE' 
        //                 },
        //       width: "100" 
        //     },		        //     { dataField: "REF_ACC_WH_PK", caption: this.$t("ref_acc_wh_pk"),
        //         lookup: { 
        //                 //dataSource: this.accTransNameList, 
        //                 dataSource: this.wareHouseList, 
        //                 displayExpr:'NAME', 
        //                 valueExpr: 'CODE' 
        //                 },
        //       width: "100" 
        //     },		        //     { dataField: "D_TAC_ABACCTCODE_PK", caption: this.$t("d_tac_abacctcode_pk"),width: "0"    },		        //     { dataField: "C_TAC_ABACCTCODE_PK", caption: this.$t("c_tac_abacctcode_pk"),width: "0"    },		        //     { dataField: "FROM_MONTH", caption: this.$t("from_month"),
        //       width: "100",
        //       format: "MM-yyyy",
        //       dataType: "date"    },		        //     { dataField: "TO_MONTH", caption: this.$t("to_month"),
        //       width: "100",
        //       format: "MM-yyyy",
        //       dataType: "date"    },		        //     { dataField: "COST_YN", caption: this.$t("cost_yn"),
        //       dataType: "boolean",
        //       editCellTemplate: "active-template",
        //       cssClass: "cell-align-center",
        //       width: "100"    },		        //     { dataField: "SYS_YN", caption: this.$t("sys_yn"),
        //       dataType: "boolean",
        //       editCellTemplate: "active-template",
        //       cssClass: "cell-align-center",
        //       width: "100"    },		        //     { dataField: "DESCRIPTION", caption: this.$t("description"),width: "100"   },
        //     { dataField: "AC_CD_VAT", caption: this.$t("ac_cd_vat"),width: "100" },
        //     { dataField: "AC_CD_AR", caption: this.$t("ac_cd_ar"),width: "100" },
        //     { dataField: "AC_CD_REV", caption: this.$t("ac_cd_rev"),width: "100" },
        //     { dataField: "AC_CD_ADV", caption: this.$t("ac_cd_adv"),width: "100" }, 
        //     { dataField: "AC_CD_TO_DR", caption: this.$t("ac_cd_to_dr"),width: "100" },
        //     { dataField: "AC_CD_TO_CR", caption: this.$t("ac_cd_to_cr"),width: "100" }, 
        //     { dataField: "TAC_ABACCTCODE_PK_VAT", caption: this.$t("tac_abacctcode_pk_vat"),width: "0"  },		        //     { dataField: "TAC_ABACCTCODE_PK_AR", caption: this.$t("tac_abacctcode_pk_ar"),width: "0"    },		        //     { dataField: "TAC_ABACCTCODE_PK_REV", caption: this.$t("tac_abacctcode_pk_rev"),width: "0"  },		        //     { dataField: "TAC_ABACCTCODE_PK_ADV", caption: this.$t("tac_abacctcode_pk_adv"),width: "0"  },		        //     { dataField: "TAC_ABACCTCODE_TO_DR", caption: this.$t("tac_abacctcode_to_dr"),width: "0"    },		        //     { dataField: "TAC_ABACCTCODE_TO_CR", caption: this.$t("tac_abacctcode_to_cr"),width: "0"    },   		        //   ]
        // }
    },
    mounted() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
    },
    methods: {
        async getListCodes() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.selectedCompany = this.companyList[0].PK

            const dso_pro_grp_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_PROGRP',
                para: [this.user.PK]
            }
            this.proGrpList = await this._dsoCall(dso_pro_grp_list, 'select', false)
            this.proGrpList.unshift({
                CODE: "",
                NAME: "Select ALL"
            });
            this.lstProGrp = '';

            const dso_line_grp_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_LINEGRP',
                para: [this.user.PK]
            }
            this.lineGrpList = await this._dsoCall(dso_line_grp_list, 'select', false)
            this.lineGrpList.unshift({
                CODE: "ALL",
                NAME: "Select ALL"
            });
            this.lstLineGrp = 'ALL';

            const dso_wh_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_WHTYPE_2',
                para: [this.user.TCO_COMPANY_PK]
            }
            this.wHTypeList = await this._dsoCall(dso_wh_list, 'select', false)

            const dso_PL_grp_list = {
                type: 'list',
                selpro: 'SYS_SEL_COST_CENTER_DIALOG',
                para: [this.user.TCO_COMPANY_PK, '', '']
            }
            this.plCenterList = await this._dsoCall(dso_PL_grp_list, 'select', false)

            const parentCodes = ["LGIN0210", "ACI00001", "LGIN0204"]
            const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK)
            if (results.length) {
                this.wareHouseTypeList = results[0]
                this.wareHouseTypeList.unshift({
                    CODE: "ALL",
                    NAME: "Select ALL"
                });
                this.lstWareHouseType = 'ALL';

                const dso_bizplace_list = {
                    type: 'list',
                    selpro: 'SYS_SEL_BIZ_PLACE_V2',
                    para: [this.selectedCompany, this.user.PK]
                }
                this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
                this.bizPlaceList.push({
                    PK: null,
                    TEXT: 'ALL'
                })
                if (this.bizPlaceList.length > 0) {
                    this.lstBizPlace = this.bizPlaceList[0].PK;
                }

                this.accTransNameList = results[1]
                //this.accCDTypeList = results[3]
                //this.lstAccType = 'D'
                this.slipTypeList = results[2]
                // this.lstSlipType = 'ALL';
            }

            //   const dso_slip_type_list = { 
            //                     type: 'list', selpro: 'SYS_SEL_SLIP_TYPE', 
            //                     para: [this.user.TCO_COMPANY_PK, "LGIN0204"] }
            //   this.slipTypeList = await this._dsoCall(dso_slip_type_list, 'select', false)
            //   this.slipTypeList.unshift({CODE: "ALL", NAME: "Select ALL"});
            //  // this.slipTypeList = results[2]  
            //   this.lstSlipType = 'ALL';

            // //ACC_type_list
            // const dso_acc_type_list = { 
            //                   type: 'list', selpro: 'SYS_SEL_ACC_PL_TYPE', 
            //                   para: ["ACC",this.user.TCO_COMPANY_PK, "ACJS0100"] }
            // this.accCDTypeList = await this._dsoCall(dso_acc_type_list, 'select', false)
            // this.lstAccType = 'D'

            //P_type_list
            // const dso_pl_type_list = { 
            //                   type: 'list', selpro: 'SYS_SEL_ACC_PL_TYPE', 
            //                   para: ["PL",this.user.TCO_COMPANY_PK, "ACJS0110"] }
            // this.plTypeList = await this._dsoCall(dso_pl_type_list, 'select', false)
            // this.lstplType = 'D'

            const dso_warehouse_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_WH_ACC',
                para: [this.selectedCompany, this.user.PK]
            }
            this.wareHouseList = await this._dsoCall(dso_warehouse_list, 'select', false)
            this.wareHouseList.unshift({
                CODE: "ALL",
                NAME: "Select ALL"
            });
            this.lstWareHouse = 'ALL';

            this.inOutTypeList.unshift({
                CODE: "ALL",
                NAME: "Select ALL"
            }, {
                CODE: "I",
                NAME: "I * IN"
            }, {
                CODE: "O",
                NAME: "O * OUT"
            });
            this.lstInOutType = 'ALL';

            const dso_trtype_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_TRTYPE',
                para: [this.user.PK]
            }
            this.trTypeList = await this._dsoCall(dso_trtype_list, 'select', false)
            this.trTypeList.unshift({
                CODE: "ALL",
                NAME: "Select ALL"
            });
            this.lstTrType = 'ALL';
        },

        async changeCompany() {

            const dso_companyL_list = {
                type: 'list',
                selpro: 'LG_LST_6080020_COMPANY',
                para: [this.selectedCompany, this.lstWareHouseType]
            }
            this.wareHouseList = await this._dsoCall(dso_companyL_list, 'select', false)
            this.lstWareHouse = 'ALL';

            const dso_PL_grp_list = {
                type: 'list',
                selpro: 'SYS_SEL_COST_CENTER_DIALOG',
                para: [this.selectedCompany, '', '']
            }
            this.plCenterList = await this._dsoCall(dso_PL_grp_list, 'select', false)

            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            } else {
                this.lstBizPlace = [];
            }
        },

        handleReturnedPartner(data) {
            this.partnerPK = data.PK
            this.partner = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`
        },

        async search() {
            this.$refs.dataGrid.loadData();
            // const params = this._formatNullValuesToEmpty([this.selectedCompany,this.lstProGrp,this.lstWareHouseType,this.lstWareHouse,this.lstInOutType,this.lstTrType,this.lstLineGrp,this.Month_fr,this.Month_to,this.lstCostYN,this.lstSysYN, this.lstBizPlace, this.lstSlipType])

            // const dso = { type: "grid", selpro: "LG_SEL_6080021", para: params }
            // const result = await this._dsoCall(dso, "select", false)
            // this.dataList = result ? result : []
            // this.$refs.dataGrid.instance.clearSelection()
        },

        onRowDblClick({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currentSeq = data.PK
                this.seqArray = this.$refs.dataGrid.getDataSource().map(x => x.PK)
                //this.seqArray = this.dataList.map(x => x.SEQ)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        openPLDialog(obj) {
            switch (obj) {
                case "D":
                    this.$refs.refPLCenterDebit.dialogIsShow = true
                    break;
                case "C":
                    this.$refs.refPLCenterCrebit.dialogIsShow = true
                    break;
            }
        },
        onDelete() {
            this.$refs.dataGrid.deleteRows();
        },
        async onSave() {
            this.$refs.dataGrid.saveData();
        },
        onSelectionChanged({
            selectedRowsData
        }) {
            this.selectedDatas = selectedRowsData;
        },
        onFill(obj) {
            // const userIdx = this.dataList.findIndex( x => x.PK === this.selectList.PK);
            let userIdx = this.$refs.dataGrid.getDataSource().findIndex((d) => d["PK"] == this.selectList.PK);
            switch (obj) {
                case "1":
                    if (userIdx > -1) {
                        this.$refs.dataGrid.setCellSelected("D_TAC_ABPL_PK", this.txtPL_D_PK)
                    }
                    break;
                case "2":
                    if (userIdx > -1) {
                        // this.dataList[userIdx].C_TAC_ABPL_PK = this.txtPL_C_PK;
                        // if (this.dataList[userIdx]._rowstatus !== "i") {
                        //   this.dataList[userIdx]._rowstatus = "u";
                        // }

                        this.$refs.dataGrid.setCellSelected("C_TAC_ABPL_PK", this.txtPL_C_PK)
                    }
                    break;
                case "3":
                    if (userIdx > -1) {
                        this.$refs.dataGrid.setCellSelected("D_TAC_ABACCTCODE_PK", this.txtAccount_D_PK);
                        this.$refs.dataGrid.setCellSelected("DR_AC_CD", this.txtAccount_NM_D)
                        // this.$refs.dataGrid.setCellValue(
                        //     "D_TAC_ABACCTCODE_PK",
                        //     this.txtAccount_PK,
                        //     this.selectList.PK
                        //   );
                        // this.$refs.dataGrid.setCellValue(
                        //     "DR_AC_CD",
                        //     this.txtAccount_NM,
                        //     this.selectList.PK
                        //   );
                        //this.dataList[userIdx].D_TAC_ABACCTCODE_PK = this.txtAccount_PK;
                        //this.dataList[userIdx].DR_AC_CD            = this.txtAccount_NM;
                    }
                    break;
                case "4":
                    if (userIdx > -1) {
                        this.$refs.dataGrid.setCellSelected("C_TAC_ABACCTCODE_PK", this.txtAccount_C_PK);
                        this.$refs.dataGrid.setCellSelected("CR_AC_CD", this.txtAccount_NM_C)
                        // this.dataList[userIdx].C_TAC_ABACCTCODE_PK = this.txtAccount_C_PK;
                        // this.dataList[userIdx].CR_AC_CD            = this.txtAccount_NM_C;
                        // if (this.dataList[userIdx]._rowstatus !== "i") {
                        //   this.dataList[userIdx]._rowstatus = "u";
                        // }
                    }
                    break;
            }
        },
        openAccountDialog(obj) {
            switch (obj) {
                case "D":
                    this.$refs.accountDebitDialog.dialogIsShow = true
                    break;
                case "C":
                    this.$refs.accountCrebitDialog.dialogIsShow = true
                    break;
            }
        },
        onReset(obj) {
            switch (obj) {
                case "1":
                    this.txtPL_D_PK = "";
                    this.txtPL_CD_D = "";
                    this.txtPL_NM_D = "";
                    break;

                case "2":
                    this.txtPL_C_PK = "";
                    this.txtPL_CD_C = "";
                    this.txtPL_NM_C = "";
                    break;

                case "3":
                    this.txtAccount_D_PK = "";
                    this.txtAccount_CD_D = "";
                    this.txtAccount_NM_D = "";
                    break;

                case "4":
                    this.txtAccount_C_PK = "";
                    this.txtAccount_CD_C = "";
                    this.txtAccount_NM_C = "";
                    break;
            }
        },
        getUppAccDebitDialog(item) {
            if (item) {
                this.txtAccount_D_PK = item.PK;
                this.txtAccount_CD_D = item.AC_CD + "-" + item.AC_NM;
                this.txtAccount_NM_D = item.AC_CD;
            }

        },
        getUppAccCrebitDialog(item) {
            if (item) {
                this.txtAccount_CD_C = item.AC_CD + "-" + item.AC_NM;
                this.txtAccount_C_PK = item.PK;
                this.txtAccount_NM_C = item.AC_CD;
            }

        },

        async onChangeWHType() {
            const dso_whtype_list = {
                type: 'list',
                selpro: 'LG_LST_6080020_WHTYPE',
                para: [this.lstWareHouseType, this.selectedCompany]
            }
            this.wareHouseTypeList = await this._dsoCall(dso_whtype_list, 'select', false)
            this.lstWareHouseType = 'ALL';
        },
        mappingPLDebitCenter(item) {
            console.log(item);
            if (item) {
                this.txtPL_D_PK = item.PK;
                this.txtPL_CD_D = item.CODE + "-" + item.NAME;
                this.txtPL_NM_D = item.CODE;
            }
        },
        mappingPLCrebitCenter(item) {
            if (item) {
                this.txtPL_C_PK = item.PK;
                this.txtPL_CD_C = item.CODE + "-" + item.NAME;
                this.txtPL_NM_C = item.CODE;
            }
        },
        mappingPLCenter(obj) {
            switch (obj) {
                case "D":
                    this.Param = "CODC0010";
                    break;
                case "C":
                    this.Param = "CODC0010";
                    break;
            }
            /*for (let i = 0; i < dataList.length; i++)
            {

            }*/
        },
        onAdd() {
            this.$refs.dataGrid.reRender();
            const time = new Date()
            const e = {};
            //this.$refs.dataGrid.addRowStruct(e)
            //this.dataList.unshift(e);
            this.$refs.dataGrid.addRowStruct({
                PK: "",
                TLG_IN_WAREHOUSE_PK: "",
                ACC_WH_PK: "",
                TLG_IT_ITEMGRP_PK: null,
                TR_TYPE: "",
                ACC_TR_TYPE: "",
                SLIP_TYPE: "",
                TLG_PB_WORK_PROCESS_PK: "",
                DR_AC_CD: "",
                CR_AC_CD: "",
                D_TAC_ABPL_PK: "",
                C_TAC_ABPL_PK: "",
                REF_ITEM_GROUP_PK: null,
                REF_WAREHOUSE_PK: null,
                REF_ACC_WH_PK: "",
                D_TAC_ABACCTCODE_PK: "",
                C_TAC_ABACCTCODE_PK: "",
                FROM_MONTH: moment(String(time)).format('YYYYMMDD'),
                TO_MONTH: "",
                COST_YN: "Y",
                SYS_YN: "Y",
                DESCRIPTION: "",
            });
        },
        selectionChanged({
            data
        }) {
            this.selectList = data;
        },
        onShowFullDetails() {
            if (this.myIcon == "mdi-arrow-up-bold-box-outline") {
                this.myIcon = "mdi-arrow-down-bold-box-outline";
                this.showGridMaster = false;
            } else {
                this.myIcon = "mdi-arrow-up-bold-box-outline";
                this.showGridMaster = true;
            }

            if (this.showGridMaster)
                this.limitHeightGridDetails = this.windowHeight - (320 + this.decreaseHeight);
            else this.limitHeightGridDetails = this.windowHeight - 320;
        },
        // valueChanged(e, colName, rowPK) {
        //   const newValue = e ? 'Y' : 'N'
        //   this.changeValue(newValue, colName, rowPK, true)
        // },
        // changeValue(value, key, pk, isModified) {
        //   this.dataList.map((item, index) => {
        //     if(item.PK === pk) {
        //       this.$set(item, key, value)
        //       if(isModified && item.PK && item._rowstatus !== "i") {
        //         item._rowstatus = "u"
        //       }
        //     }
        //   })
        // },
        // checkUpdated(e) {
        //     if (e.data._rowstatus !== "i") {
        //       e.data._rowstatus = "u";
        //     }
        //   },

        async print() {
            var txtBookCCY = "";
            var print_amt_info = "";
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            const lst_print_amt_info = await this._getCommonCode("TPS0055", 0);
            if (lst_print_amt_info.length > 0) {
                print_amt_info = lst_print_amt_info.find(x => x.DEF_YN == "Y").CODE;
            }
            const lst_CIRCULARS = await this._getCommonCode("AC150001", 0);
            var CIRCULARS_info = "";
            if (lst_CIRCULARS.length > 0) {
                CIRCULARS_info = lst_CIRCULARS[0].CODE;
            }
            var report_info = this.reportList.find(x => x.CODE == this.selectedReport);

            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "GFQC0029";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            /*const commoncode = await this._getCommonCode2( [ "ACBG0040"],  this.selectedCompany );
            const result = commoncode[0];
            result.forEach(e => {
              if (e.DEF_YN == "Y") {
                txtBookCCY = e.CODE; 
              }
            }); */
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR2,
                P_CIRCULARS: CIRCULARS_info,
                P_PRINT_AMOUNT: print_amt_info,
                P_BOOK_CCY: txtBookCCY,
                P_COMPANY: this.selectedCompany,
                P_SEQ: this.seq,
                P_VOUCHER_TYPE: this.selectedVoucherType,
                P_CUST_CD: this.partner,
                P_STATUS: this.selectedStatus,
                P_VOUCHER_NO: this.voucherNo,
                P_TR_FR_DT: this.dateFrom,
                P_TR_TO_DT: this.dateTo,
                P_RP_PERSON: this.rpPerson,
                P_DESC1: this.description,
                P_DESC2: this.descriptionLocal,
                P_LANG: this.selectedLang
            }];
            var file_nm = report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                if (result) {
                    this._ExcelSaveAs(result, file_nm);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        }
    }
}
</script>
