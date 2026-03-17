<template>
<v-container fluid class="pa-0">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card outlined tile>
                        <v-container fluid class="pb-0">
                            <v-row dense align="center" justify="space-between">
                                <!-- row 1 -->
                                <!-- Company -->
                                <v-col lg="2" class="pb-0">
                                    <v-select outlined clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="selectedCompany" @change="changeCompany"></v-select>
                                </v-col>
                                <!-- Month -->
                                <v-col cols="3" class="pb-0">
                                    <v-row dense align="center" justify="space-between">
                                        <v-col cols="6" class="pb-0">
                                            <date-control type="months" @returnValue="Month_fr = $event"></date-control>
                                        </v-col>
                                        <v-col cols="6" class="pb-0">
                                            <date-control type="months" @returnValue="Month_to = $event"></date-control>
                                        </v-col>
                                    </v-row>

                                </v-col>
                                <!-- line_grp -->
                                <v-col cols="2" class="pb-0">
                                    <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('line_grp')" :items="lineGrpList" v-model="lstLineGrp" @change="search"></v-select>
                                </v-col>
                                <!-- pro_grp -->
                                <v-col cols="2" class="pb-0">
                                    <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('pro_grp')" :items="proGrpList" v-model="lstProGrp" @change="search"></v-select>
                                </v-col>
                                <v-col cols="3" class="pb-0">
                                    <v-row dense>
                                        <v-col md="6" class="pb-0">
                                            <v-text-field outlined clearable dense hide-details :label="$t('item_name')" v-model="txtItem"></v-text-field>
                                        </v-col>
                                        <v-col md="6" class="pb-0">
                                            <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('active_flag')" :items="activeFlagList" v-model="lstActiveFlag_S" @change="search"></v-select>
                                        </v-col>
                                    </v-row>
                                </v-col>
                            </v-row>
                            <v-row dense align="center" justify="space-between">
                                <!-- row 2 -->
                                <v-col cols="2" class="pb-0" v-show="dataType=='wh_gr'">
                                    <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('ware_house_group')" :items="wareHouseGroupList" v-model="lstWareHouseGroup" @change="search"></v-select>
                                </v-col>
                                <!-- biz place-->
                                <v-col cols="2" class="pb-0">
                                    <v-select outlined dense hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                                </v-col>
                                <!-- ware house -->
                                <v-col cols="3" class="pb-0">
                                    <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('ware_house_type')" :items="wareHouseTypeList" v-model="lstWareHouseType" @change="onChangeWHType"></v-select>
                                </v-col>
                                <v-col cols="2" class="pb-0">
                                    <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('ware_house')" :items="wareHouseList" v-model="lstWareHouse" @change="search"></v-select>
                                </v-col>
                                <!-- Transaction  -->
                                <v-col cols="2" class="pb-0">
                                    <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('transaction')" :items="inOutTypeList" v-model="lstInOutType" @change="search"></v-select>
                                </v-col>
                                <v-col cols="3" class="pb-0">
                                    <v-row dense>
                                        <v-col md="6" class="pb-0">
                                            <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('transaction')" :items="trTypeList" v-model="lstTrType" @change="search"></v-select>
                                        </v-col>
                                        <v-col md="6" class="pb-0">
                                            <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="search">
                                                <v-icon>mdi-magnify</v-icon>
                                            </v-btn>
                                            <v-btn icon depressed tile color="error" @click="onDelete">
                                                <v-icon>mdi-delete-outline</v-icon>
                                            </v-btn>
                                            <v-btn icon tile :color="currentTheme" @click="onSave">
                                                <v-icon>mdi-content-save</v-icon>
                                            </v-btn>
                                        </v-col>
                                    </v-row>
                                </v-col>
                            </v-row>
                            <v-row>
                                <!-- row 5 -->
                                <v-col cols="2" class="pb-0">
                                    <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('load_transaction')" :items="loadTrFromList" v-model="lstLoadTrFrom" @change="search"></v-select>
                                </v-col>
                                <v-col cols="2" class="pb-0">
                                    <date-control type="months" @returnValue="dtMonth = $event"></date-control>
                                </v-col>
                                <v-col cols="1">
                                  <div class="d-flex">
                                    <BaseButton icon_type="process" :btn_text="$t('load')" :disabled="isProcessing" @onclick="LoadData" />
                                  </div>
                                </v-col>
                                <v-col cols="2" class="pb-0">
                                    <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('active_flag')" :items="activeFlagList" v-model="lstActiveFlag" @change="search"></v-select>
                                </v-col>
                                <v-col cols="4">
                                    <div class="d-flex"> 
                                        <BaseButton icon_type="set"  :btn_text="$t('fill')" @onclick="onFill('5')" />
                                        <BaseButton icon_type="delete" :btn_text="$t('delete all')" @onclick="OnSetALL('DELETE')" />
                                        <BaseButton icon_type="update" :btn_text="$t('update lg')" @onclick="OnUpd_LG" />
                                        <BaseButton icon_type="set" :btn_text="$t('set active all')" @onclick="OnSetALL('SET_ACTIVE_ALL')" />
                                    </div>
                                </v-col>
                            </v-row>
                            <v-row dense>
                                <v-col cols="12" class="py-1">
                                    <v-btn text icon color="red lighten-2" @click="onShowFullDetails">
                                        <v-icon color="orange darken-2">{{ this.myIcon}}</v-icon>
                                    </v-btn>
                                </v-col>
                            </v-row>
                            <v-row justify="start" v-if="showGridMaster">
                                <v-col cols="2"></v-col>
                                <!-- <v-col lg="3" cols="12">
                        <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('pl_type_list')" :items="plTypeList" v-model="lstplType"></v-select>
                      </v-col> -->
                                <v-col cols="4" class="pl-2">
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="9" class="pr-1">
                                            <v-text-field v-model="txtPL_D_PK" v-show="false"></v-text-field>
                                            <v-text-field outlined clearable dense hide-details :label="$t('pl_cd_dedit')" @dblclick="openPLDialog('D')" v-model="txtPL_CD_D" :placeholder="$t('doubleclick_to_get_data')"></v-text-field>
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
                                            <v-text-field outlined clearable dense hide-details :label="$t('pl_cd_crebit')" @dblclick="openPLDialog('C')" v-model="txtPL_CD_C" :placeholder="$t('doubleclick_to_get_data')"></v-text-field>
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
                                <!-- <v-col lg="3" cols="12">
                        <v-select outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('acc_type_list')" :items="accCDTypeList" v-model="lstAccType"></v-select>
                      </v-col> -->
                                <v-col cols="4" class="pl-2">
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="9" class="pr-1">
                                            <v-text-field v-model="txtAccount_D_PK" v-show="false"></v-text-field>
                                            <v-text-field outlined clearable dense hide-details readonly :label="$t('account_cd_debit')" @dblclick="openAccountDialog('D')" v-model="txtAccount_CD_D" :placeholder="$t('doubleclick_to_get_data')"></v-text-field>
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
                                            <v-text-field outlined clearable dense hide-details readonly :label="$t('account_cd_crebit')" @dblclick="openAccountDialog('C')" v-model="txtAccount_CD_C" :placeholder="$t('doubleclick_to_get_data')"></v-text-field>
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
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row align="center" justify="center">
                <v-col cols="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                        <DataGridView ref="dataGrid" :header="Grdheaders" :auto_load="true" :max_height="limitHeight" @cellDblClick="onRowDblClick" @cellClick="selectionChanged" select_mode="Multiple" @onSelectionChanged="onSelectionChanged" sel_procedure="LG_SEL_6085020" upd_procedure="LG_UPD_6085020" :filter_paras="[
                this.selectedCompany ,
                this.lstProGrp ,
                this.txtItem ,
                this.lstWareHouseType ,
                this.lstWareHouse  ,
                this.lstInOutType,
                this.lstTrType ,
                this.lstLineGrp ,
                this.lstActiveFlag_S,
                this.lstWareHouseGroup,
                this.Month_fr,
                this.Month_to,
                this.lstBizPlace]" :update_paras="[
                  'PK',		                  'TRANS_NAME',                  
                  'WH_NAME',                     
                  'GRP_NM',                      
                  'ITEM_CODE',                   
                  'ITEM_NAME',                   
                  'D_AC_CD',                       
                  'C_AC_CD',                       
                  'D_TAC_ABPL_PK',               
                  'C_TAC_ABPL_PK',               
                  'LINE_NAME',                   
                  'WH_NAME',                     
                  'D_TAC_ABACCTCODE_PK',         
                  'C_TAC_ABACCTCODE_PK',         
                  'TLG_IN_WAREHOUSE_PK',         
                  'DEPARTMENT',                  
                  'CLOSE_MONTH',                 
                  'ACTIVE_YN',                   
                  'DESCRIPTION',               
                  'UPD_LG_YN',		                  'REF_WAREHOUSE_PK',            
                  'TRANS_CODE',                  
                  'TLG_PB_LINE_PK',              
                  'TLG_IT_ITEMGRP_PK'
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
        dtMonth: "",
        dataList: [],
        seqArray: [],
        currentSeq: null,
        proGrpList: [],
        lstProGrp: "",
        lineGrpList: [],
        lstLineGrp: "",
        lstWareHouseType: "",
        wareHouseTypeList: [],
        wareHouseList: [],
        lstWareHouse: "",
        inOutTypeList: [],
        lstInOutType: "",
        trTypeList: [],
        lstTrType: "",
        txtItem: "",
        activeFlagList: [{
                CODE: "Y",
                NAME: "Yes"
            },
            {
                CODE: "N",
                NAME: "No"
            },
            {
                CODE: "ALL",
                NAME: "Select All"
            }
        ],
        lstActiveFlag_S: "ALL",
        lstActiveFlag: "ALL",
        wareHouseGroupList: [],
        lstWareHouseGroup: "",
        txtAccount_C_PK: "",
        txtAccount_CD_C: "",
        txtAccount_NM_C: "",

        txtPL_C_PK: "",
        txtPL_CD_C: "",
        txtPL_D_PK: "",
        txtPL_CD_D: "",
        txtAccount_D_PK: "",
        txtAccount_CD_D: "",
        txtAccount_NM_D: "",
        showGridMaster: false,
        myIcon: 'mdi-arrow-down-bold-box-outline',
        loadTrFromList: [{
                CODE: "1",
                NAME: "1-From LG WH Trans Setting"
            },
            {
                CODE: "2",
                NAME: "2-Automatically"
            }
        ],
        lstLoadTrFrom: "1",
        selectedItemKeys: [],
        selectList: [],
        plCenterList: [],
        bizPlaceList: [],
        lstBizPlace: '',
        dataType: '',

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
        Grdheaders() {
            return [{
                    dataField: "TRANS_NAME",
                    caption: this.$t("trans_name"),
                    width: "150"
                },
                {
                    dataField: "WH_NAME",
                    caption: this.$t("wh_name"),
                    width: "200"
                },
                {
                    dataField: "GRP_NM",
                    caption: this.$t("grp_nm"),
                    width: "150"
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                    width: "150"
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    width: "150"
                },
                {
                    dataField: "D_AC_CD",
                    caption: this.$t("d_ac_cd"),
                    width: "150"
                },
                {
                    dataField: "C_AC_CD",
                    caption: this.$t("c_ac_cd"),
                    width: "150"
                },
                {
                    dataField: "D_TAC_ABPL_PK",
                    caption: this.$t("d_tac_abpl_pk"),
                    lookup: {
                        dataSource: this.plCenterList,
                        displayExpr: 'NAME',
                        valueExpr: 'PK'
                    },
                    width: "150"
                },
                {
                    dataField: "C_TAC_ABPL_PK",
                    caption: this.$t("c_tac_abpl_pk"),
                    lookup: {
                        dataSource: this.plCenterList,
                        displayExpr: 'NAME',
                        valueExpr: 'PK'
                    },
                    width: "150"
                },
                {
                    dataField: "LINE_NAME",
                    caption: this.$t("line_name"),
                    width: "150"
                },
                {
                    dataField: "WH_NAME_OUT",
                    caption: this.$t("wh_name_out"),
                    width: "150"
                },
                {
                    dataField: "DEPARTMENT",
                    caption: this.$t("department"),
                    width: "150"
                },
                {
                    dataField: "CLOSE_MONTH",
                    caption: this.$t("close_month"),
                    cssClass: "cell-align-center",
                    width: "150"
                },
                {
                    dataField: "ACTIVE_YN",
                    caption: this.$t("active_yn"),
                    // dataType: "boolean",
                    // editCellTemplate: "active-template",
                    // cssClass: "cell-align-center",
                    // width:"150" 
                    cellTemplate: "checkbox",
                    alignment: "center",
                    width: "50"
                },
                {
                    dataField: "DESCRIPTION",
                    caption: this.$t("description"),
                    width: "150"
                },
                {
                    dataField: "UPD_LG_YN",
                    caption: this.$t("upd_lg_yn"),
                    // dataType: "boolean",
                    // editCellTemplate: "active-template",
                    // cssClass: "cell-align-center",
                    cellTemplate: "checkbox",
                    alignment: "center",
                    width: "50"
                },
            ]
        }
    },
    //   headers() {
    //     return [
    //       { dataField: "PK", caption: this.$t("pk"), width:"0" },
    //       { dataField: "TRANS_NAME", caption: this.$t("trans_name"), width:"150" },		    //       { dataField: "WH_NAME", caption: this.$t("wh_name"), width:"200" },		    //       { dataField: "GRP_NM", caption: this.$t("grp_nm"), width:"150" },		    //       { dataField: "ITEM_CODE", caption: this.$t("item_code"), width:"150" },		    //       { dataField: "ITEM_NAME", caption: this.$t("item_name"), width:"150" },		    //       { dataField: "D_AC_CD", caption: this.$t("d_ac_cd"), width:"150" },
    //       { dataField: "C_AC_CD", caption: this.$t("c_ac_cd"), width:"150" },		    //       { dataField: "D_TAC_ABPL_PK", caption: this.$t("d_tac_abpl_pk"),
    //         lookup: { 
    //                   dataSource: this.plCenterList, 
    //                   displayExpr:'NAME', 
    //                   valueExpr: 'PK' 
    //                   },
    //        width:"150" },		    //       { dataField: "C_TAC_ABPL_PK", caption: this.$t("c_tac_abpl_pk"),
    //         lookup: { 
    //                 dataSource: this.plCenterList, 
    //                 displayExpr:'NAME', 
    //                 valueExpr: 'PK' 
    //                 },
    //         width:"150" },		    //       { dataField: "LINE_NAME", caption: this.$t("line_name"), width:"150" },		    //       { dataField: "WH_NAME_OUT", caption: this.$t("wh_name_out"), width:"150" },		    //       { dataField: "D_TAC_ABACCTCODE_PK", caption: this.$t("d_tac_abacctcode_pk") , width:"0"},		    //       { dataField: "C_TAC_ABACCTCODE_PK", caption: this.$t("c_tac_abacctcode_pk"), width:"0" },		    //       { dataField: "TLG_IN_WAREHOUSE_PK", caption: this.$t("tlg_in_warehouse_pk") , width:"0"},		    //       { dataField: "DEPARTMENT", caption: this.$t("department"), width:"150" },		    //       { dataField: "CLOSE_MONTH", caption: this.$t("close_month"), 
    //         cssClass: "cell-align-center",
    //         width:"150" 
    //       },		    //       { dataField: "ACTIVE_YN", caption: this.$t("active_yn"), 
    //           dataType: "boolean",
    //           editCellTemplate: "active-template",
    //           cssClass: "cell-align-center",
    //           width:"150" 
    //       },		    //       { dataField: "DESCRIPTION", caption: this.$t("description"), width:"150" },		    //       { dataField: "UPD_LG_YN", caption: this.$t("upd_lg_yn"),
    //         dataType: "boolean",
    //         editCellTemplate: "active-template",
    //         cssClass: "cell-align-center",
    //         width:"150" },		    //       { dataField: "REF_WAREHOUSE_PK", caption: this.$t("ref_warehouse_pk"), width:"0" },		    //       { dataField: "TRANS_CODE", caption: this.$t("trans_code"), width:"0" },		    //       { dataField: "TLG_PB_LINE_PK", caption: this.$t("tlg_pb_line_pk"), width:"0" },		    //       { dataField: "TLG_IT_ITEMGRP_PK", caption: this.$t("tlg_it_itemgrp_pk"), width:"0" }          		    //     ]
    //   }
    // },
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

            const dso_wh_grp_list = {
                type: 'list',
                selpro: 'LG_SEL_6085020_WH_TREE_LST',
                para: [this.user.PK]
            }
            this.wareHouseGroupList = await this._dsoCall(dso_wh_grp_list, 'select', false)
            this.lstWareHouseGroup = null;

            const dso_PL_grp_list = {
                type: 'list',
                selpro: 'SYS_SEL_COST_CENTER_DIALOG',
                para: [this.user.TCO_COMPANY_PK, '', '']
            }
            this.plCenterList = await this._dsoCall(dso_PL_grp_list, 'select', false)

            const parentCodes = ["LGIN0210"]
            const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK)
            if (results.length) {
                this.wareHouseTypeList = results[0]
                this.wareHouseTypeList.unshift({
                    CODE: "ALL",
                    NAME: "Select ALL"
                });
                this.lstWareHouseType = 'ALL';

            }

            const dso_warehouse_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_WH',
                para: [this.user.PK]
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

            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            };
        },

        async changeCompany() {
            const dso_companyL_list = {
                type: 'list',
                selpro: 'LG_LST_6085020_COMPANY',
                para: [this.selectedCompany, this.lstWareHouseType]
            }
            this.wareHouseList = await this._dsoCall(dso_companyL_list, 'select', false)
            this.lstWareHouse = 'ALL';

            const dso_PL_grp_list = {
                type: 'list',
                selpro: 'SYS_SEL_COST_CENTER_DIALOG',
                para: [this.selectedCompany, '', '']
            }
            this.plCenterList = await this._dsoCall(dso_PL_grp_list, 'select', false);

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
            };
        },

        handleReturnedPartner(data) {
            this.partnerPK = data.PK
            this.partner = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`
        },

        async search() {
            this.$refs.dataGrid.loadData();
            // const params = this._formatNullValuesToEmpty([  this.selectedCompany , this.lstProGrp ,this.txtItem ,this.lstWareHouseType ,this.lstWareHouse  ,this.lstInOutType, this.lstTrType , this.lstLineGrp ,this.lstActiveFlag_S, this.lstWareHouseGroup,this.Month_fr,this.Month_to, this.lstBizPlace ])

            // const dso = { type: "grid", selpro: "LG_SEL_6085020", para: params }
            // const result = await this._dsoCall(dso, "select", false)
            // this.dataList = result ? result : []
            // this.$refs.dataGrid.Clear();
        },

        onRowDblClick({
            rowType,
            data
        }) {
            /*if(rowType === "data") {
              this.currentSeq = data.SEQ
              this.seqArray = this.dataList.map(x => x.SEQ)
              this.$refs.accountSlipDialog.dialogIsShow = true
            }*/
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
            for (let i = 0; i < this.dataList.length; i++) {
                //if(this.selectList.includes(this.dataList[i].PK))
                if (this.dataList[i].PK = this.selectList.PK) {
                    this.dataList[i]._rowstatus = "d";
                }
            }
            this.onSave();
        },
        async onSave() {
            this.$refs.dataGrid.saveData();
            // const dso={
            //   type:'grid',
            //   selpro:'LG_SEL_6085020',
            //   updpro:'LG_UPD_6085020',
            //   para:  [  this.selectedCompany , this.lstProGrp ,this.txtItem ,this.lstWareHouseType ,this.lstWareHouse  ,this.lstInOutType, this.lstTrType , this.lstLineGrp ,this.lstActiveFlag_S, this.lstWareHouseGroup,this.Month_fr,this.Month_to, this.lstBizPlace ],   //type array[]
            //   elname: [
            //             '_rowstatus',
            //             'PK',		            //             'TRANS_NAME',                  
            //             'WH_NAME',                     
            //             'GRP_NM',                      
            //             'ITEM_CODE',                   
            //             'ITEM_NAME',                   
            //             'AC_CD',                       
            //             'AC_CD',                       
            //             'D_TAC_ABPL_PK',               
            //             'C_TAC_ABPL_PK',               
            //             'LINE_NAME',                   
            //             'WH_NAME',                     
            //             'D_TAC_ABACCTCODE_PK',         
            //             'C_TAC_ABACCTCODE_PK',         
            //             'TLG_IN_WAREHOUSE_PK',         
            //             'DEPARTMENT',                  
            //             'CLOSE_MONTH',                 
            //             'ACTIVE_YN',                   
            //             'DESCRIPTION',               
            //             'UPD_LG_YN',		            //             'REF_WAREHOUSE_PK',            
            //             'TRANS_CODE',                  
            //             'TLG_PB_LINE_PK',              
            //             'TLG_IT_ITEMGRP_PK'
            //     ],   //type array[]
            //   data: this.dataList,  //array json          
            // }

            // const result = await this._dsoCall(dso, "update", false);
            // if (result) {
            //   this.showNotification("success", this.$t("update_success"), "");
            //   this.dataList = result;
            // }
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
                        this.$refs.dataGrid.setCellSelected("C_TAC_ABPL_PK", this.txtPL_C_PK)
                    }
                    break;
                case "3":
                    if (userIdx > -1) {
                        this.$refs.dataGrid.setCellSelected("D_TAC_ABACCTCODE_PK", this.txtAccount_D_PK);
                        this.$refs.dataGrid.setCellSelected("D_AC_CD", this.txtAccount_NM_D)
                    }
                    break;
                case "4":
                    if (userIdx > -1) {
                        this.$refs.dataGrid.setCellSelected("C_TAC_ABACCTCODE_PK", this.txtAccount_C_PK);
                        this.$refs.dataGrid.setCellSelected("C_AC_CD", this.txtAccount_NM_C)
                        // }
                    }
                    break;
                case "5":
                    if (userIdx > -1) {
                        this.$refs.dataGrid.setCellSelected("ACTIVE_YN", this.lstActiveFlag);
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
                    break;

                case "2":
                    this.txtPL_C_PK = "";
                    this.txtPL_CD_C = "";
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
                this.txtAccount_CD_D = item.AC_CD + " - " + item.AC_NM;
                this.txtAccount_NM_D = item.AC_CD;
            }

        },
        getUppAccCrebitDialog(item) {
            if (item) {
                this.txtAccount_CD_C = item.AC_CD + " - " + item.AC_NM;
                this.txtAccount_C_PK = item.PK;
                this.txtAccount_NM_C = item.AC_CD;
            }
        },
        async LoadData() {
            if (confirm("Do you want to load transaction?")) {
                const dso = {
                    type: "process",
                    updpro: "LG_PRO_6085020_3",
                    para: [this.selectedCompany, this.dtMonth, this.lstLoadTrFrom, this.lstBizPlace]
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result.length > 0) {
                    this.showNotification(
                        "success",
                        this.$t("process_success", "common"),
                        ""
                    );
                }
            }
        },
        async OnSetALL(obj) {
            switch (obj) {
                case "DELETE":
                    const dso = {
                        type: "process",
                        updpro: "LG_PRO_6085020_1",
                        para: [this.selectedCompany, this.dtMonth, this.lstBizPlace]
                    };
                    const result = await this._dsoCall(dso, "process", false);
                    if (result.length > 0) {
                        this.showNotification(
                            "success",
                            this.$t("process_success", "common"),
                            ""
                        );
                    }
                    break;
                case "SET_ACTIVE_ALL":
                    const dso2 = {
                        type: "process",
                        updpro: "LG_PRO_6085020_2",
                        para: [this.selectedCompany, this.dtMonth, this.lstBizPlace]
                    };
                    const result2 = await this._dsoCall(dso2, "process", false);
                    if (result2.length > 0) {
                        this.showNotification(
                            "success",
                            this.$t("process_success", "common"),
                            ""
                        );
                    }
                    break;
            }
        },
        async OnUpd_LG() {
            console.log("OnUpd_LG" + this.selectList);
            if (this.selectList.length == 0) {
                this.showNotification("warning", this.$t("you_select_a_row"), "");
                return;
            } else {
                const userIdx = this.dataList.findIndex(x => x.PK === this.selectList.PK);
                if (userIdx > -1) {
                    this.dataList[userIdx].UPD_LG_YN = "Y";
                    if (this.dataList[userIdx]._rowstatus !== "i") {
                        this.dataList[userIdx]._rowstatus = "u";
                    }
                }
                this.onSave();
            }
        },
        async onChangeWHType() {
            const dso_whtype_list = {
                type: 'list',
                selpro: 'LG_LST_6085020_WHTYPE',
                para: [this.lstWareHouseType, this.selectedCompany]
            }
            this.wareHouseTypeList = await this._dsoCall(dso_whtype_list, 'select', false)
            this.lstWareHouseType = 'ALL';
        },
        mappingPLDebitCenter(item) {
            if (item) {
                this.txtPL_D_PK = item.PK;
                this.txtPL_CD_D = item.CODE + "-" + item.NAME;
            }
        },
        mappingPLCrebitCenter(item) {
            if (item) {
                this.txtPL_C_PK = item.PK;
                this.txtPL_CD_C = item.CODE + "-" + item.NAME;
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
        valueChanged(e, colName, rowPK) {
            const newValue = e ? 'Y' : 'N'
            this.changeValue(newValue, colName, rowPK, true)
        },
        changeValue(value, key, pk, isModified) {
            this.dataList.map((item, index) => {
                if (item.PK === pk) {
                    this.$set(item, key, value)
                    if (isModified && item.PK && item._rowstatus !== "i") {
                        item._rowstatus = "u"
                    }
                }
            })
        },
        checkUpdated(e) {
            if (e.data._rowstatus !== "i") {
                e.data._rowstatus = "u";
            }
        },
        selectionChanged({
            data
        }) {
            this.selectList = data;
        },
        onSelectionChanged({
            selectedRowsData
        }) {
            this.selectedDatas = selectedRowsData;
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
                this.limitHeightGridDetails =
                this.windowHeight - (320 + this.decreaseHeight);
            else this.limitHeightGridDetails = this.windowHeight - 320;
        },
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
