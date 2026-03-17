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
                                <v-col lg="4" class="pb-0">
                                    <v-select dense outlined hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="selectedCompany" @change="changeCompany"></v-select>
                                </v-col>
                                <v-col lg="2" class="pb-0">
                                    <v-select dense outlined hide-details item-value="CODE" item-text="NAME" :label="$t('')" :items="aCC_DCList" v-model="lstACC_DC" @change="changeCompany"></v-select>
                                </v-col>
                                <v-col lg="4" cols="12">
                                    <v-row dense>
                                        <v-col lg="11" cols="12">
                                            <v-text-field ref="txtAccount_CD" dense hide-details :label="$t('account_cd')" @keypress.enter="search" outlined @dblclick="openAccountDialog('S')" v-model="l_txtAccount">
                                            </v-text-field>
                                        </v-col>
                                        <!-- <v-col  lg="4" cols="12">
                                <v-text-field  v-model="txtAccount_PK" v-show="false"  ></v-text-field>
                            <v-text-field clearable dense outlined hide-details readonly :label="$t('account_cd')" @dblclick="openAccountDialog('S')" v-model="txtAccount_CD"  ></v-text-field>
                            </v-col>
                            <v-col  lg="7" cols="12">
                                    <v-text-field clearable dense outlined hide-details readonly :label="$t('account_nm')" @dblclick="openAccountDialog('S')" v-model="txtAccount_NM"  ></v-text-field>
                            </v-col> -->
                                        <v-col lg="1" cols="12">
                                            <v-tooltip bottom class="text-left">
                                                <template v-slot:activator="{ on }">
                                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onReset('5')" v-on="on">
                                                        <v-icon>mdi-eraser</v-icon>
                                                    </v-btn>

                                                </template>
                                                <span>{{ $t("fill", "common") }}</span>
                                            </v-tooltip>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <div class="d-flex justify-end">
                                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search" :disabled="isProcessing" />
                                        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onSave" :disabled="isProcessing" />
                                        <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="OnPrint" :disabled="isProcessing" />
                                    </div>
                                    <!-- <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="search">
                            <v-icon>mdi-magnify</v-icon>
                          </v-btn>
                          <v-btn  v-show="grdType=='show'" icon tile :color="currentTheme"    @click="onSave" >
                            <v-icon>mdi-content-save</v-icon>
                            </v-btn>
                          <v-tooltip bottom>
                              <template v-slot:activator="{ on }">
                                  <v-btn icon tile color="success" :disabled="isProcessing" @click="OnPrint" v-on="on">
                                      <v-icon>mdi-file-excel</v-icon>
                                  </v-btn>
                              </template>
                              <span>{{ $t("export_excel") }}</span>
                          </v-tooltip> -->
                                </v-col>

                                <!-- row 2 -->
                                <!-- Month -->
                                <v-col cols="2" class="pb-0">
                                    <v-row dense align="center" justify="space-between">
                                        <v-col cols="6" class="pb-0">
                                            <date-control type="months" @returnValue="Month_fr = $event"></date-control>
                                        </v-col>
                                        <v-col cols="6" class="pb-0">
                                            <date-control type="months" @returnValue="Month_to = $event"></date-control>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols="2" class="pl-3">
                                    <BaseSelect outlined :label="$t('biz_center')" v-model="lstBizCenter" :lstData="bizCenterList" item-text="NAME" item-value="PK" />
                                </v-col>
                                <v-col lg="2" class="pb-0">
                                    <v-select outlined dense hide-details item-value="CODE" item-text="NAME" :label="$t('ware_house')" :items="wareHouseList" v-model="lstWareHouse" @change="search"></v-select>
                                </v-col>
                                <v-col lg="4" cols="12">
                                    <v-row dense align="center" justify="space-between">
                                        <v-col lg="11" cols="12">
                                            <v-text-field ref="txtItem_CD" dense hide-details :label="$t('item_code')" @keypress.enter="search" outlined @dblclick="openItemDialog('S')" v-model="l_txtItem">
                                            </v-text-field>
                                        </v-col>
                                        <!-- <v-col  lg="4" cols="12">
                                <v-text-field  v-model="txtItem_PK" v-show="false"  ></v-text-field>
                                <v-text-field clearable dense outlined hide-details  :label="$t('item_code')" @dblclick="openItemDialog('S')" v-model="txtItem_CD"  ></v-text-field>
                            </v-col>
                            <v-col  lg="7" cols="12">
                                <v-text-field clearable dense outlined hide-details  :label="$t('item_name')" @dblclick="openItemDialog('S')" v-model="txtItem_NM"  ></v-text-field>
                            </v-col> -->
                                        <v-col lg="1" cols="12" class="text-left">
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onReset('7')" v-on="on">
                                                        <v-icon>mdi-eraser</v-icon>
                                                    </v-btn>

                                                </template>
                                                <span>{{ $t("fill", "common") }}</span>
                                            </v-tooltip>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <BaseCheckbox :label="$t('unit_yn')" true-value="Y" false-value="N" v-model="chkUnitYN" />
                                </v-col>

                                <!-- row 3 -->
                                <!-- biz place-->
                                <v-col cols="2" class="pb-0">
                                    <v-select dense outlined hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                                </v-col>
                                <v-col lg="2" class="pb-0">
                                    <v-select dense outlined hide-details item-value="CODE" item-text="NAME" :label="$t('transaction')" :items="trTypeList" v-model="lstTrType" @change="search"></v-select>
                                </v-col>
                                <v-col lg="2" class="pb-0">
                                    <v-select readonly dense outlined hide-details item-value="CODE" item-text="NAME" :label="$t('')" :items="aCC_DCList" v-model="lstACC_DC" @change="changeCompany"></v-select>
                                </v-col>

                                <v-col lg="4" cols="12">
                                    <v-row dense align="center" justify="space-between">
                                        <v-col lg="11" cols="12">
                                            <v-text-field readonly ref="txtPL_CD" dense hide-details :label="$t('pl_cost_cd')" @keypress.enter="search" outlined @dblclick="openPLDialog('S')" v-model="l_txtPL">
                                            </v-text-field>
                                        </v-col>
                                        <!-- <v-col  lg="4" cols="12">
                                <v-text-field  v-model="txtPL_PK" v-show="false"  ></v-text-field>
                                <v-text-field clearable dense outlined hide-details readonly :label="$t('pl_cost_cd')" @dblclick="openPLDialog('S')" v-model="txtPL_CD"  ></v-text-field>
                            </v-col>
                            <v-col  lg="7" cols="12">
                                <v-text-field clearable dense outlined hide-details readonly :label="$t('pl_cost_nm')" @dblclick="openPLDialog('S')" v-model="txtPL_NM"  ></v-text-field>
                            </v-col> -->
                                        <v-col lg="1" cols="12" class="text-left">
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onReset('6')" v-on="on">
                                                        <v-icon>mdi-eraser</v-icon>
                                                    </v-btn>

                                                </template>
                                                <span>{{ $t("fill", "common") }}</span>
                                            </v-tooltip>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-btn text icon color="red lighten-2" @click="onShowFullDetails">
                                        <v-icon color="orange darken-2">{{ this.myIcon}}</v-icon>
                                    </v-btn>
                                </v-col>
                            </v-row>
                            <v-row justify="start" v-if="showGridMaster">
                                <!-- row 3 -->
                                <v-col lg="1" cols="12">
                                </v-col>
                                <v-col lg="4" cols="12">
                                    <v-text-field ref="txtPL_CD_D" readonly dense hide-details :label="$t('pl_cd_dedit')" @keypress.enter="search" outlined @dblclick="openPLDialog('D')" v-model="l_txtPL_D">
                                    </v-text-field>
                                </v-col>
                                <!-- <v-col lg="1" cols="12">
                            <v-text-field  v-model="txtPL_D_PK" v-show="false"  ></v-text-field>
                            <v-text-field clearable dense hide-details  :label="$t('pl_cd_dedit')" @dblclick="openPLDialog('D')" v-model="txtPL_CD_D"  ></v-text-field>
                      </v-col> 
                      <v-col lg="3" cols="12">
                            <v-text-field clearable dense hide-details  :label="$t('pl_nm_dedit')" @dblclick="openPLDialog('D')" v-model="txtPL_NM_D"  ></v-text-field>
                      </v-col>  -->
                                <v-col lg="1" cols="12" class="text-left">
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
                                <v-col lg="4" cols="12">
                                    <v-text-field ref="txtPL_CD_C" readonly dense hide-details :label="$t('pl_cd_crebit')" @keypress.enter="search" outlined @dblclick="openPLDialog('C')" v-model="l_txtPL_C">
                                    </v-text-field>
                                </v-col>
                                <!-- <v-col  lg="1" cols="12">
                            <v-text-field  v-model="txtPL_C_PK" v-show="false"  ></v-text-field>
                            <v-text-field clearable dense hide-details  :label="$t('pl_cd_crebit')" @dblclick="openPLDialog('C')" v-model="txtPL_CD_C"  ></v-text-field>
                      </v-col> 
                      <v-col  lg="3" cols="12">
                            <v-text-field clearable dense hide-details  :label="$t('pl_nm_crebit')" @dblclick="openPLDialog('C')" v-model="txtPL_NM_C"  ></v-text-field>
                      </v-col>  -->
                                <v-col lg="1" cols="12" class="text-left">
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
                                <v-col lg="1" cols="12">
                                </v-col>
                                <!-- row 4 -->
                                <v-col lg="1" cols="12">
                                </v-col>
                                <v-col lg="4" cols="12">
                                    <v-text-field ref="txtAccount_CD_D" readonly dense hide-details :label="$t('account_cd_debit')" @keypress.enter="search" outlined @dblclick="openAccountDialog('D')" v-model="l_txtAccount_NM_D">
                                    </v-text-field>
                                </v-col>
                                <!-- <v-col  lg="1" cols="12">
                          <v-text-field  v-model="txtAccount_D_PK" v-show="false"  ></v-text-field>
                          <v-text-field clearable dense hide-details readonly :label="$t('account_cd_debit')" @dblclick="openAccountDialog('D')" v-model="txtAccount_CD_D"  ></v-text-field>
                      </v-col>
                      <v-col  lg="3" cols="12">
                          <v-text-field clearable dense hide-details readonly :label="$t('account_nm_debit')" @dblclick="openAccountDialog('D')" v-model="txtAccount_NM_D"  ></v-text-field>
                      </v-col> -->
                                <v-col lg="1" cols="12" class="text-left">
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
                                <v-col lg="4" cols="12">
                                    <v-text-field ref="txtAccount_CD_C" readonly dense hide-details :label="$t('account_cd_crebit')" @keypress.enter="search" outlined @dblclick="openAccountDialog('C')" v-model="l_txtAccount_NM_C">
                                    </v-text-field>
                                </v-col>
                                <!-- <v-col  lg="1" cols="12">
                          <v-text-field  v-model="txtAccount_C_PK" v-show="false"  ></v-text-field>
                          <v-text-field clearable dense hide-details readonly :label="$t('account_cd_crebit')" @dblclick="openAccountDialog('C')" v-model="txtAccount_CD_C"  ></v-text-field>
                      </v-col>
                      <v-col  lg="3" cols="12">
                          <v-text-field clearable dense hide-details readonly :label="$t('account_nm_crebit')" @dblclick="openAccountDialog('C')" v-model="txtAccount_NM_C"  ></v-text-field>
                      </v-col> -->
                                <v-col lg="1" cols="12" class="text-left">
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
                                <v-col lg="1" cols="12">
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row align="center" justify="center">
                <v-col cols="12" class="py-0">
                    <v-tabs dark background-color="#4DB6AC" class="mb-2" height="35" show-arrows next-icon="mdi-arrow-right-bold-box-outline" prev-icon="mdi-arrow-left-bold-box-outline" color="deep-orange darken-4" v-model="tab_control">
                        <v-tab>{{ $t('iob') }}</v-tab>
                        <v-tab>{{ $t('bal') }}</v-tab>
                        <v-tab>{{ $t('out') }}</v-tab>
                        <v-tab>{{ $t('in') }}</v-tab>
                    </v-tabs>
                    <v-tabs-items v-model="tab_control" v-resize="onResize">
                        <v-tab-item>
                            <v-row align="center" justify="center">
                                <v-col cols="12" class="py-0">
                                    <v-card outlined tile v-resize="onResize">
                                        <DataGridView ref="dataGridIOB" :header="headersIOB" sel_procedure="SP_SEL_6085060_IOB" select_mode="Single" :filter_paras="this._formatNullValuesToEmpty
                      ([this.selectedCompany,
                        this.Month_fr,
                        this.Month_to , 
                        this.txtItem_PK ,
                        this.txtItem_CD,
                        this.txtItem_NM, 
                        this.txtAccount_PK,
                        this.txtAccount_CD,
                        this.txtAccount_NM ,
                        this.lstWareHouse , 
                        this.txtPL_PK, 
                        'N', 
                        '', 
                        this.lstBizPlace,
                        this.lstBizCenter ])" :is_allow_paste="false" :max_height="limitHeight - 50" @cellDblClick="onRowDblClick" @cellClick="selectionChanged" :filterRow="true" />
                                    </v-card>
                                </v-col>
                            </v-row>
                        </v-tab-item>
                        <v-tab-item>
                            <v-row align="center" justify="center">
                                <v-col cols="12" class="py-0">
                                    <v-card outlined tile v-resize="onResize">
                                        <DataGridView ref="dataGridBAL" :header="headersBAL" sel_procedure="SP_SEL_6085060_BAL" select_mode="Single" :filter_paras="this._formatNullValuesToEmpty
                      ([ this.selectedCompany,
                        this.Month_fr,
                        this.Month_to,
                        this.txtItem_PK,
                        this.txtItem_CD,
                        this.txtItem_NM,
                        this.txtAccount_PK,
                        this.lstWareHouse,
                        this.txtPL_PK,
                        'N',
                        '', 
                        this.lstBizPlace,
                        this.lstBizCenter
                      ])" :is_allow_paste="false" :max_height="limitHeight - 50" @cellDblClick="onRowDblClick" @cellClick="selectionChanged" :filterRow="true" />
                                    </v-card>
                                </v-col>
                            </v-row>
                        </v-tab-item>
                        <v-tab-item>
                            <v-row align="center" justify="center">
                                <v-col cols="12" class="py-0">
                                    <v-card outlined tile v-resize="onResize">
                                        <DataGridView ref="dataGridOUT" :header="headersOUT" sel_procedure="SP_SEL_6085060_OUT" select_mode="Multiple" :filter_paras="this._formatNullValuesToEmpty([
                        this.selectedCompany,
                        this.Month_fr,
                        this.Month_to,
                        this.txtItem_PK,
                        this.txtItem_CD,
                        this.txtItem_NM,
                        this.txtAccount_PK,
                        this.txtAccount_CD,
                        this.txtAccount_NM,
                        this.lstWareHouse,
                        this.txtPL_PK,
                        'N',
                        '' ,
                        '',
                        this.lstACC_DC,
                        this.lstPL_DC,
                        this.lstTrType, 
                        this.lstBizPlace,
                        this.lstBizCenter])" upd_procedure="SP_UPD_6085060_OUT" :update_paras="[
                          'PL_DR',
                          'PL_CR',
                          'AC_DR',
                          'AC_CR',
                          'TLG_CLOSING_MONTH_D_PK',
                          'PK'
                        ]" :is_allow_paste="false" :max_height="limitHeight - 50" @cellDblClick="onRowDblClick" @cellClick="selectionChanged" :filterRow="true" />
                                    </v-card>
                                </v-col>
                            </v-row>
                        </v-tab-item>
                        <v-tab-item>
                            <v-row align="center" justify="center">
                                <v-col cols="12" class="py-0">
                                    <v-card outlined tile v-resize="onResize">
                                        <DataGridView ref="dataGridIN" :header="headersIN" sel_procedure="SP_SEL_6085060_IN" select_mode="Multiple" :filter_paras="this._formatNullValuesToEmpty([
                          this.selectedCompany,
                          this.Month_fr,
                          this.Month_to,
                          this.txtItem_PK,
                          this.txtItem_CD,
                          this.txtItem_NM,
                          this.txtAccount_PK,
                          this.txtAccount_CD,
                          this.txtAccount_NM,
                          this.lstWareHouse,
                          this.txtPL_PK,
                          'N',
                          '' ,
                          '',
                          this.lstACC_DC,
                          this.lstPL_DC,
                          this.lstTrType, 
                          this.lstBizPlace,
                          this.lstBizCenter])" upd_procedure="SP_UPD_6085060_IN" :update_paras="[
                            'PL_DR',
                            'PL_CR',
                            'AC_DR',
                            'AC_CR',
                            'TLG_CLOSING_MONTH_D_PK',
                            'PK'
                        ]" :is_allow_paste="false" :max_height="limitHeight - 50" @cellDblClick="onRowDblClick" @cellClick="selectionChanged" :filterRow="true" />
                                    </v-card>
                                </v-col>
                            </v-row>
                        </v-tab-item>
                    </v-tabs-items>
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <alert-dialog ref="alertDialog"></alert-dialog>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingPLCenter"></cost-center-dialog>
    <cost-center-dialog ref="refPLCenterDebit" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingPLDebitCenter"></cost-center-dialog>
    <cost-center-dialog ref="refPLCenterCrebit" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingPLCrebitCenter"></cost-center-dialog>
    <account-dialog ref="accountDebitDialog" @returnAccountInfo="getUppAccDebitDialog"></account-dialog>
    <account-dialog ref="accountCrebitDialog" @returnAccountInfo="getUppAccCrebitDialog"></account-dialog>
    <account-dialog ref="accountDialog" @returnAccountInfo="getUppAccDialog"></account-dialog>
    <dynamic-dialog ref="refDynamicDialog" :companyPK="user.TCO_COMPANY_PK" :header="dynamicHeader" :listLabel="listLabel" :listData="listData" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" :multiSelectMode="multiSelectMode" @returnData="onSelectItemInfo"></dynamic-dialog>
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
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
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
        dataListIOB: [],
        seqArray: [],
        currentSeq: null,
        lstWareHouseType: "",
        wareHouseList: [],
        lstWareHouse: "",
        inOutTypeList: [],
        trTypeList: [],
        lstTrType: "",
        txtItem_CD: "",
        txtItem_NM: "",
        txtAccount_C_PK: "",
        txtAccount_CD_C: "",
        txtAccount_NM_C: "",
        txtPL_C_PK: "",
        txtPL_CD_C: "",
        txtPL_NM_C: "",
        txtPL_D_PK: "",
        txtPL_CD_D: "",
        txtPL_NM_D: "",
        txtAccount_D_PK: "",
        txtAccount_CD_D: "",
        txtAccount_NM_D: "",
        showGridMaster: false,
        myIcon: 'mdi-arrow-down-bold-box-outline',
        selectedItemKeys: [],
        selectList: [],
        lstACC_DC: "",
        aCC_DCList: [{
                CODE: "",
                NAME: "ALL"
            },
            {
                CODE: "1",
                NAME: "Debit"
            },
            {
                CODE: "2",
                NAME: "Credit"
            }
        ],
        lstPL_DC: "",
        pL_DCList: [{
                CODE: "",
                NAME: "ALL"
            },
            {
                CODE: "1",
                NAME: "Debit"
            },
            {
                CODE: "2",
                NAME: "Credit"
            }
        ],
        txtAccount_PK: "",
        txtAccount_CD: "",
        txtAccount_NM: "",
        txtPL_PK: "",
        txtPL_CD: "",
        txtPL_NM: "",
        tab_control: 0,
        txtItem_PK: "",
        dataListIN: [],
        dataListOUT: [],
        dataListBAL: [],
        plCenterList: [],
        dialogTitle: "",
        listData: [],
        listLabel: "",
        codeLabel: "",
        nameLabel: "",
        procedure: "",
        moreParas: null,
        autoSearch: false,
        dynamicHeader: [],
        multiSelectMode: false,
        bizPlaceList: [],
        lstBizPlace: "",

        l_txtAccount_NM_D: "",
        l_txtAccount_NM_C: "",
        l_txtAccount: "",
        l_txtItem: "",

        l_txtPL_D: "",
        l_txtPL_C: "",
        l_txtPL: "",
        chkUnitYN: "",

        currentPK: null,
        grdType: "",
        bizCenterList: [],
        lstBizCenter: '',

    }),

    created() {
        this.getListCodes();
    },
    watch: {
        tab_control(val) {
            if (val == "2" || val == "3") {
                this.grdType = "show";
            } else {
                this.grdType = "";
            }
        },
        l_txtItem(val) {
            if (!val) {
                this.txtItem_CD = '';
                this.txtItem_NM = '';
                this.txtItem_PK = '';
            } else {
                this.txtItem_CD = val;
            }
        }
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

        headersIOB() {
            const self = this;
            return [{
                    dataField: "AC_CD",
                    caption: this.$t("ac_cd"),
                    width: "100"
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("ac_nm"),
                    width: "100"
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                    width: "100"
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    width: "200"
                },
                {
                    dataField: "UOM",
                    caption: this.$t("uom"),
                    cssClass: "cell-align-center",
                    width: "80"
                },
                {
                    dataField: "WH_NAME",
                    caption: this.$t("wh_name"),
                    width: "100"
                },
                {
                    dataField: "PL_CD",
                    caption: this.$t("pl_cd"),
                    width: "0"
                },
                {
                    dataField: "PL_NM",
                    caption: this.$t("pl_nm"),
                    width: "0"
                },
                {
                    dataField: "LAST_QTY",
                    caption: this.$t("last_qty"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "LAST_UNIT",
                    caption: this.$t("last_unit"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: this.chkUnitYN == 'Y' ? "100" : "0",
                    allowEditing: false,
                },
                {
                    dataField: "LAST_FAMT",
                    caption: this.$t("last_famt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "LAST_AMT",
                    caption: this.$t("last_amt"),
                    dataType: 'number',
                    summaryType: 'sum',
                    formatFloat: 0,
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "INPUT_QTY",
                    caption: this.$t("input_qty"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "INPUT_UNIT",
                    caption: this.$t("input_unit"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: this.chkUnitYN == 'Y' ? "100" : "0",
                    allowEditing: false,
                },
                {
                    dataField: "IN_TRAMT",
                    caption: this.$t("in_tramt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "IN_AMT",
                    caption: this.$t("in_amt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "OUTPUT_QTY",
                    caption: this.$t("output_qty"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "OUTPUT_UNIT",
                    caption: this.$t("output_unit"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: this.chkUnitYN == 'Y' ? "100" : "0",
                    allowEditing: false,
                },
                {
                    dataField: "OUTPUT_TRAMT",
                    caption: this.$t("output_tramt"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "OUTPUT_AMT",
                    caption: this.$t("output_amt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100"
                },
                {
                    dataField: "END_QTY",
                    caption: this.$t("end_qty"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "END_UNIT",
                    caption: this.$t("end_unit"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: this.chkUnitYN == 'Y' ? "100" : "0",
                    allowEditing: false,
                },
                {
                    dataField: "END_TRAMT",
                    caption: this.$t("end_tramt"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "END_AMT",
                    caption: this.$t("end_amt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "WH_ID",
                    caption: this.$t("wh_id"),
                    width: "100"
                },
                {
                    dataField: "TAC_ABACCTCODE_PK",
                    caption: this.$t("tac_abacctcode_pk"),
                    width: "0"
                },
                {
                    dataField: "TAC_ABPL_PK",
                    caption: this.$t("tac_abpl_pk"),
                    width: "0"
                }
            ]
        },
        headersBAL() {
            const self = this;
            return [{
                    dataField: "AC_CD",
                    caption: this.$t("ac_cd"),
                    width: "100"
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("ac_nm"),
                    width: "100"
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                    width: "100"
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    width: "100"
                },
                {
                    dataField: "WH_NAME",
                    caption: this.$t("wh_name"),
                    width: "100"
                },
                {
                    dataField: "PL_CD",
                    caption: this.$t("pl_cd"),
                    width: "0"
                },
                {
                    dataField: "PL_NM",
                    caption: this.$t("pl_nm"),
                    width: "0"
                },
                {
                    dataField: "END_QTY",
                    caption: this.$t("end_qty"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    width: "100"
                },
                {
                    dataField: "END_UNIT",
                    caption: this.$t("end_unit"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100"
                },
                {
                    dataField: "END_TRAMT",
                    caption: this.$t("end_tramt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100"
                },
                {
                    dataField: "END_AMT",
                    caption: this.$t("end_amt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100"
                }
            ]
        },
        headersOUT() {
            const self = this;
            return [{
                    dataField: "TRANS_NAME",
                    caption: this.$t("trans_name"),
                    cssClass: "cell-align-center",
                    width: "100"
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucherno"),
                    width: "100"
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("tr_date"),
                    cssClass: "cell-align-center",
                    format: this.curLang.DATE_FORMAT,
                    dataType: "date",
                    width: "100"
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                    width: "100"
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    width: "200"
                },
                {
                    dataField: "UOM",
                    caption: this.$t("uom"),
                    cssClass: "cell-align-center",
                    width: "80"
                },
                {
                    dataField: "OUTPUT_QTY",
                    caption: this.$t("output_qty"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    width: "100"
                },
                {
                    dataField: "OUT_UPRICE",
                    caption: this.$t("out_uprice"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100"
                },
                {
                    dataField: "OUT_AMT",
                    caption: this.$t("out_amt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100"
                },
                {
                    dataField: "OUT_TRAMT",
                    caption: this.$t("out_tramt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100"
                },
                {
                    dataField: "APVAT_FAMT",
                    caption: this.$t("apvat_famt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "0"
                },
                {
                    dataField: "APVAT_AMT",
                    caption: this.$t("apvat_amt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "0"
                },
                {
                    dataField: "WH_NAME",
                    caption: this.$t("wh_name"),
                    width: "100"
                },
                {
                    dataField: "ACCD_DR",
                    caption: this.$t("accd_dr"),
                    width: "100"
                },
                {
                    dataField: "ACCD_CR",
                    caption: this.$t("accd_cr"),
                    width: "100"
                },
                {
                    dataField: "PL_DR",
                    caption: this.$t("pl_dr"),
                    lookup: {
                        dataSource: this.plCenterList,
                        displayExpr: 'NAME',
                        valueExpr: 'PK'
                    },
                    width: "100"
                },
                {
                    dataField: "PL_CR",
                    caption: this.$t("pl_cr"),
                    lookup: {
                        dataSource: this.plCenterList,
                        displayExpr: 'NAME',
                        valueExpr: 'PK'
                    },
                    width: "100"
                },
                {
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_id"),
                    width: "100"
                },
                {
                    dataField: "WH_IN",
                    caption: this.$t("warehouse_in"),
                    width: "100"
                },
                {
                    dataField: "AC_DR",
                    caption: this.$t("ac_dr"),
                    width: "0"
                },
                {
                    dataField: "AC_CR",
                    caption: this.$t("ac_cr"),
                    width: "0"
                },
                {
                    dataField: "REMARK2",
                    caption: this.$t("remark2"),
                    width: "100"
                },
                {
                    dataField: "TLG_CLOSING_MONTH_D_PK",
                    caption: this.$t("tlg_closing_month_d_pk"),
                    width: "0"
                },
                {
                    dataField: "PK",
                    caption: this.$t("pk"),
                    width: "0"
                }
            ]
        },
        headersIN() {
            const self = this;
            return [{
                    dataField: "TRANS_NAME",
                    caption: this.$t("trans_name"),
                    width: "100"
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucherno"),
                    width: "100"
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("tr_date"),
                    cssClass: "cell-align-center",
                    format: this.curLang.DATE_FORMAT,
                    dataType: "date",
                    width: "100"
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                    width: "100"
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    width: "200"
                },
                {
                    dataField: "UOM",
                    caption: this.$t("uom"),
                    cssClass: "cell-align-center",
                    width: "80"
                },
                {
                    dataField: "INPUT_QTY",
                    caption: this.$t("input_qty"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100"
                },
                {
                    dataField: "IN_UPRICE",
                    caption: this.$t("in_uprice"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100"
                },
                {
                    dataField: "IN_AMT",
                    caption: this.$t("in_amt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "100"
                },
                {
                    dataField: "IN_TRAMT",
                    caption: this.$t("in_tramt"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    width: "100"
                },
                {
                    dataField: "APVAT_FAMT",
                    caption: this.$t("apvat_famt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "0"
                },
                {
                    dataField: "APVAT_AMT",
                    caption: this.$t("apvat_amt"),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    width: "0"
                },
                {
                    dataField: "WH_NAME",
                    caption: this.$t("wh_name"),
                    width: "100"
                },
                {
                    dataField: "ACCD_DR",
                    caption: this.$t("accd_dr"),
                    width: "100"
                },
                {
                    dataField: "ACCD_CR",
                    caption: this.$t("accd_cr"),
                    width: "100"
                },
                {
                    dataField: "PL_DR",
                    caption: this.$t("pl_dr"),
                    lookup: {
                        dataSource: this.plCenterList,
                        displayExpr: 'NAME',
                        valueExpr: 'PK'
                    },
                    width: "100"
                },
                {
                    dataField: "PL_CR",
                    caption: this.$t("pl_cr"),
                    lookup: {
                        dataSource: this.plCenterList,
                        displayExpr: 'NAME',
                        valueExpr: 'PK'
                    },
                    width: "100"
                },
                {
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_id"),
                    width: "100"
                },
                {
                    dataField: "WH_IN",
                    caption: this.$t("wh_in"),
                    width: "100"
                },
                {
                    dataField: "AC_DR",
                    caption: this.$t("ac_dr"),
                    width: "0"
                },
                {
                    dataField: "AC_CR",
                    caption: this.$t("ac_cr"),
                    width: "0"
                },
                {
                    dataField: "REMARK2",
                    caption: this.$t("remark2"),
                    width: "100"
                },
                {
                    dataField: "TLG_CLOSING_MONTH_D_PK",
                    caption: this.$t("tlg_closing_month_d_pk"),
                    width: "0"
                },
                {
                    dataField: "PK",
                    caption: this.$t("pk"),
                    width: "0"
                }
            ]
        }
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

            const dso_warehouse_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_WH',
                para: [this.user.PK]
            }
            this.wareHouseList = await this._dsoCall(dso_warehouse_list, 'select', false)
            this.wareHouseList.unshift({
                CODE: "",
                NAME: "Select ALL"
            });
            this.lstWareHouse = '';

            const dso_trtype_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_TRTYPE_2',
                para: [this.user.PK]
            }
            this.trTypeList = await this._dsoCall(dso_trtype_list, 'select', false)
            this.trTypeList.unshift({
                CODE: "",
                NAME: "Select ALL"
            });
            this.lstTrType = '';

            const dso_PL_grp_list = {
                type: 'list',
                selpro: 'SYS_SEL_COST_CENTER_DIALOG',
                para: [this.user.TCO_COMPANY_PK, '', '']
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
            };

            this.getBizCenter();
        },

        async changeCompany() {
            const dso_companyL_list = {
                type: 'list',
                selpro: 'AC_LST_6080020_COMPANY',
                para: [this.selectedCompany, this.lstWareHouseType]
            }
            this.wareHouseList = await this._dsoCall(dso_companyL_list, 'select', false)
            this.lstWareHouse = 'ALL';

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
            console.log(this.tab_control);
            let code = this.tab_control;
            switch (code) {
                case 0:
                    this.$refs.dataGridIOB.loadData();
                    break;
                case 1:
                    this.$refs.dataGridBAL.loadData();

                    break;
                case 2:
                    this.$refs.dataGridOUT.loadData();
                    break;
                case 3:
                    this.$refs.dataGridIN.loadData();
                    break;
            }
        },

        onRowDblClick({
            rowType,
            data
        }) {
            /* if(rowType === "data") {
               this.currentSeq = data.SEQ
               this.seqArray = this. dataListIOB.map(x => x.SEQ)
               this.$refs.accountSlipDialog.dialogIsShow = true
             }*/
        },
        openPLDialog(obj) {
            switch (obj) {
                case "S":
                    this.$refs.refPLCenter.dialogIsShow = true
                    break;
                case "D":
                    this.$refs.refPLCenterDebit.dialogIsShow = true
                    break;
                case "C":
                    this.$refs.refPLCenterCrebit.dialogIsShow = true
                    break;
            }
        },
        onDelete() {
            for (let i = 0; i < this.dataListIOB.length; i++) {
                if (this.selectList.includes(this.dataListIOB[i].PK)) {
                    this.dataListIOB[i]._rowstatus = "d";
                }
            }
            this.onSave();
        },
        async onSave() {
            let code = this.tab_control;
            switch (code) {
                case 0:

                    break;
                case 1:

                    break;
                case 2:
                    this.$refs.dataGridOUT.saveData();
                    break;
                case 3:
                    this.$refs.dataGridIN.saveData();
                    break;
            }
        },
        onFill(obj) {

            if (this.selectList.length == 0) {
                this.showNotification("warning", this.$t("you_select_a_row"), "");
                return;
            } else {
                let code = this.tab_control;
                console.log(obj);
                switch (obj) {
                    case "1":
                        switch (code) {
                            case 0:
                                break;
                            case 1:
                                break;
                            case 2:
                                let userIdx2 = this.$refs.dataGridOUT.getDataSource().findIndex((d) => d["PK"] == this.selectList.PK);
                                if (userIdx2 > -1) {
                                    this.$refs.dataGridOUT.setCellSelected("PL_DR", this.txtPL_D_PK)
                                }
                                break;
                            case 3:
                                let userIdx3 = this.$refs.dataGridIN.getDataSource().findIndex((d) => d["PK"] == this.selectList.PK);
                                if (userIdx3 > -1) {
                                    this.$refs.dataGridIN.setCellSelected("PL_DR", this.txtPL_D_PK)
                                }
                                break;
                        }
                        break;
                    case "2":
                        switch (code) {
                            case 0:
                                break;
                            case 1:
                                break;
                            case 2:
                                let userIdx2 = this.$refs.dataGridOUT.getDataSource().findIndex((d) => d["PK"] == this.selectList.PK);
                                if (userIdx2 > -1) {
                                    this.$refs.dataGridOUT.setCellSelected("PL_CR", this.txtPL_C_PK)
                                }
                                break;
                            case 3:
                                let userIdx3 = this.$refs.dataGridIN.getDataSource().findIndex((d) => d["PK"] == this.selectList.PK);
                                if (userIdx3 > -1) {
                                    this.$refs.dataGridIN.setCellSelected("PL_CR", this.txtPL_C_PK)
                                }
                                break;
                        }
                        break;
                    case "3":
                        switch (code) {
                            case 0:
                                break;
                            case 1:
                                break;
                            case 2:
                                let userIdx2 = this.$refs.dataGridOUT.getDataSource().findIndex((d) => d["PK"] == this.selectList.PK);
                                if (userIdx2 > -1) {
                                    this.$refs.dataGridOUT.setCellSelected("AC_DR", this.txtAccount_D_PK);
                                    this.$refs.dataGridOUT.setCellSelected("ACCD_DR", this.txtAccount_CD_D);
                                }
                                break;
                            case 3:
                                let userIdx3 = this.$refs.dataGridIN.getDataSource().findIndex((d) => d["PK"] == this.selectList.PK);
                                if (userIdx3 > -1) {
                                    this.$refs.dataGridIN.setCellSelected("AC_DR", this.txtAccount_D_PK);
                                    this.$refs.dataGridIN.setCellSelected("ACCD_DR", this.txtAccount_CD_D);
                                }
                                break;
                        }
                        break;
                    case "4":
                        switch (code) {
                            case 0:
                                break;
                            case 1:
                                break;
                            case 2:
                                let userIdx2 = this.$refs.dataGridOUT.getDataSource().findIndex((d) => d["PK"] == this.selectList.PK);
                                if (userIdx2 > -1) {
                                    this.$refs.dataGridOUT.setCellSelected("AC_CR", this.txtAccount_C_PK);
                                    this.$refs.dataGridOUT.setCellSelected("ACCD_CR", this.txtAccount_CD_C);
                                }
                                break;
                            case 3:
                                let userIdx3 = this.$refs.dataGridIN.getDataSource().findIndex((d) => d["PK"] == this.selectList.PK);
                                if (userIdx3 > -1) {
                                    this.$refs.dataGridIN.setCellSelected("AC_CR", this.txtAccount_C_PK);
                                    this.$refs.dataGridIN.setCellSelected("ACCD_CR", this.txtAccount_CD_C);
                                }
                                break;
                        }
                        break;
                    case "5":
                        // if (userIdx > -1) {
                        //     this.dataList[userIdx].ACTIVE_YN = this.lstActiveFlag;
                        //     if (this.dataList[userIdx]._rowstatus !== "i") {
                        //       this.dataList[userIdx]._rowstatus = "u";
                        //     }
                        //   }
                        break;
                }
            }
        },
        openAccountDialog(obj) {
            switch (obj) {
                case "S":
                    this.$refs.accountDialog.dialogIsShow = true
                    break;
                case "D":
                    this.$refs.accountDebitDialog.dialogIsShow = true
                    break;
                case "C":
                    this.$refs.accountCrebitDialog.dialogIsShow = true
                    break;
            }
        },
        async openItemDialog() {
            this.listData = await this._callProcedure("lg_sel_itemgroup_list", [this.selectedCompany, ]);
            this.dialogTitle = this.$t("item_code");
            this.listLabel = this.$t("item_group");
            this.codeLabel = this.$t("item_code");
            this.nameLabel = this.$t("item_name");
            this.dynamicHeader = this.BuildDynamicHeader("TLG_IT_ITEM");
            this.procedure = "lg_sel_item_dynamic_dlg";
            this.moreParas = null;
            this.autoSearch = true;
            this.multiSelectMode = false;
            this.$refs.refDynamicDialog.dialogIsShow = true;
            //this.selectedAccount = { ...row };
        },
        onReset(obj) {
            switch (obj) {
                case "1":
                    this.txtPL_D_PK = "";
                    this.txtPL_CD_D = "";
                    this.txtPL_NM_D = "";
                    this.l_txtPL_D = "";
                    break;

                case "2":
                    this.txtPL_C_PK = "";
                    this.txtPL_CD_C = "";
                    this.txtPL_NM_C = "";
                    this.l_txtPL_C = "";
                    break;

                case "3":
                    this.txtAccount_D_PK = "";
                    this.txtAccount_CD_D = "";
                    this.txtAccount_NM_D = "";
                    this.l_txtAccount_NM_D = "";
                    break;

                case "4":
                    this.txtAccount_C_PK = "";
                    this.txtAccount_CD_C = "";
                    this.txtAccount_NM_C = "";
                    this.l_txtAccount_NM_C = "";
                    break;
                case "5":
                    this.txtAccount_PK = "";
                    this.txtAccount_CD = "";
                    this.txtAccount_NM = "";
                    this.l_txtAccount = "";
                    break;
                case "6":
                    this.txtPL_PK = "";
                    this.txtPL_CD = "";
                    this.txtPL_NM = "";
                    this.l_txtPL = "";
                    break;
                case "7":
                    this.txtItem_CD = "";
                    this.txtItem_NM = "";
                    this.txtItem_PK = "";
                    this.l_txtItem = "";
                    break;
            }
        },
        getUppAccDebitDialog(item) {
            if (item) {
                this.txtAccount_D_PK = item.PK;
                this.txtAccount_CD_D = item.AC_CD;
                this.txtAccount_NM_D = item.AC_NM;
                this.l_txtAccount_NM_D = item.AC_CD + ' - ' + item.AC_NM;
            }

        },
        getUppAccCrebitDialog(item) {
            if (item) {
                this.txtAccount_CD_C = item.AC_CD;
                this.txtAccount_C_PK = item.PK;
                this.txtAccount_NM_C = item.AC_NM;
                this.l_txtAccount_NM_C = item.AC_CD + ' - ' + item.AC_NM;
            }

        },
        getUppAccDialog(item) {
            if (item) {
                this.txtAccount_CD = item.AC_CD;
                this.txtAccount_PK = item.PK;
                this.txtAccount_NM = item.AC_NM;
                this.l_txtAccount = item.AC_CD + ' - ' + item.AC_NM;
            }
        },

        async OnSetALL(obj) {
            switch (obj) {
                case "1":
                    const dso = {
                        type: "process",
                        updpro: "AC_PRO_6080020_1",
                        para: [this.selectedCompany, this.dtMonth]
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
                case "2":
                    const dso2 = {
                        type: "process",
                        updpro: "AC_PRO_6080020_2",
                        para: [this.selectedCompany, this.dtMonth]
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
            const dso2 = {
                type: "process",
                updpro: "AC_PRO_6080020_2",
                para: [this.selectedCompany, this.dtMonth]
            };
            const result2 = await this._dsoCall(dso2, "process", false);
            if (result2.length > 0) {
                this.showNotification(
                    "success",
                    this.$t("process_success", "common"),
                    ""
                );
            }
        },

        mappingPLDebitCenter(item) {
            if (item) {
                this.txtPL_D_PK = item.PK;
                this.txtPL_CD_D = item.CODE;
                this.txtPL_NM_D = item.NAME;
                this.l_txtPL_D = item.CODE + ' - ' + item.NAME;
            }
        },
        mappingPLCrebitCenter(item) {
            if (item) {
                this.txtPL_C_PK = item.PK;
                this.txtPL_CD_C = item.CODE;
                this.txtPL_NM_C = item.NAME;
                this.l_txtPL_C = item.CODE + ' - ' + item.NAME;
            }
        },
        mappingPLCenter(item) {
            if (item) {
                this.txtPL_PK = item.PK;
                this.txtPL_CD = item.CODE;
                this.txtPL_NM = item.NAME;
                this.l_txtPL = item.CODE + ' - ' + item.NAME;
            }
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
                this.limitHeightGridDetails =
                this.windowHeight - (320 + this.decreaseHeight);
            else this.limitHeightGridDetails = this.windowHeight - 320;
        },
        async OnPrint() {
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBizPlace);
            const cbo_ReportExcel = await this._getCommonCode('ACRPT01', this.selectedCompany);
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            if (this.tab_control == 0) {
                var report_info = "";
                if (this.chkUnitYN == "Y") {
                    report_info = cbo_ReportExcel.find(x => x.CODE == "6085060_IOB_UNIT");
                } else {
                    report_info = cbo_ReportExcel.find(x => x.CODE == "6085060_IOB");
                }
                if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                    return;
                }
                var param = [{
                    P_TAB: 'IOB',
                    P_RPT_ID: report_info.VAL1,
                    P_RPT_URL: report_info.VAL2,
                    P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID,
                    P_COMP_NM: company_info.TEXT,
                    P_COMP_TAX: company_info.TAX_CODE,
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_FR_MONTH: this.Month_fr,
                    P_TO_MONTH: this.Month_to,
                    P_Item_PK: this.txtItem_PK,
                    P_Item_CD: this.txtItem_CD,
                    P_Item_NM: this.txtItem_NM,
                    P_ACCOUNT_PK: this.txtAccount_PK,
                    P_ACCOUNT_CD: this.txtAccount_CD,
                    P_ACCOUNT_NM: this.txtAccount_NM,
                    P_LSTWAREHOUSE: this.lstWareHouse,
                    P_PL_PK: this.txtPL_PK,
                    P_BIZ_CENTER : this.lstBizCenter,
                    P_N: 'N',
                    P_NULL: '',
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME,
                    P_BIZ_NM: BizPlace_info.LOC_NM,
                    P_BIZ_TAX: BizPlace_info.TAX_CD,
                    P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
            } else if (this.tab_control == 1) {
                var report_info = cbo_ReportExcel.find(x => x.CODE == "6085060_BAL");
                if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                    return;
                }
                var param = [{
                    P_TAB: 'BAL',
                    P_RPT_ID: report_info.VAL1,
                    P_RPT_URL: report_info.VAL2,
                    P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID,
                    P_COMP_NM: company_info.TEXT,
                    P_COMP_TAX: company_info.TAX_CODE,
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_FR_MONTH: this.Month_fr,
                    P_TO_MONTH: this.Month_to,
                    P_Item_PK: this.txtItem_PK,
                    P_Item_CD: this.txtItem_CD,
                    P_Item_NM: this.txtItem_NM,
                    P_ACCOUNT_PK: this.txtAccount_PK,
                    P_ACCOUNT_CD: this.txtAccount_CD,
                    P_ACCOUNT_NM: this.txtAccount_NM,
                    P_LSTWAREHOUSE: this.lstWareHouse,
                    P_PL_PK: this.txtPL_PK,
                    P_BIZ_CENTER : this.lstBizCenter,
                    P_N: 'N',
                    P_NULL: '',
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME,
                    P_BIZ_NM: BizPlace_info.LOC_NM,
                    P_BIZ_TAX: BizPlace_info.TAX_CD,
                    P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
            } else if (this.tab_control == 2) {
                var report_info = cbo_ReportExcel.find(x => x.CODE == "6085060_OUT");
                if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                    return;
                }
                var param = [{
                    P_TAB: 'OUT',
                    P_RPT_ID: report_info.VAL1,
                    P_RPT_URL: report_info.VAL2,
                    P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID,
                    P_COMP_NM: company_info.TEXT,
                    P_COMP_TAX: company_info.TAX_CODE,
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_FR_MONTH: this.Month_fr,
                    P_TO_MONTH: this.Month_to,
                    P_Item_PK: this.txtItem_PK,
                    P_Item_CD: this.txtItem_CD,
                    P_Item_NM: this.txtItem_NM,
                    P_ACCOUNT_PK: this.txtAccount_PK,
                    P_ACCOUNT_CD: this.txtAccount_CD,
                    P_ACCOUNT_NM: this.txtAccount_NM,
                    P_LSTWAREHOUSE: this.lstWareHouse,
                    P_PL_PK: this.txtPL_PK,
                    P_BIZ_CENTER : this.lstBizCenter,
                    P_N: 'N',
                    P_NULL: '',
                    P_NULL_1: '',
                    P_ACC_DC: this.lstACC_DC,
                    P_PL_DC: this.lstPL_DC,
                    P_TRTYPE: this.lstTrType,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME,
                    P_BIZ_NM: BizPlace_info.LOC_NM,
                    P_BIZ_TAX: BizPlace_info.TAX_CD,
                    P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
            } else {
                var report_info = cbo_ReportExcel.find(x => x.CODE == "6085060_IN");
                if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                    return;
                }
                var param = [{
                    P_TAB: 'IN',
                    P_RPT_ID: report_info.VAL1,
                    P_RPT_URL: report_info.VAL2,
                    P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID,
                    P_COMP_NM: company_info.TEXT,
                    P_COMP_TAX: company_info.TAX_CODE,
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_FR_MONTH: this.Month_fr,
                    P_TO_MONTH: this.Month_to,
                    P_Item_PK: this.txtItem_PK,
                    P_Item_CD: this.txtItem_CD,
                    P_Item_NM: this.txtItem_NM,
                    P_ACCOUNT_PK: this.txtAccount_PK,
                    P_ACCOUNT_CD: this.txtAccount_CD,
                    P_ACCOUNT_NM: this.txtAccount_NM,
                    P_LSTWAREHOUSE: this.lstWareHouse,
                    P_PL_PK: this.txtPL_PK,
                    P_BIZ_CENTER : this.lstBizCenter,
                    P_N: 'N',
                    P_NULL: '',
                    P_NULL_1: '',
                    P_ACC_DC: this.lstACC_DC,
                    P_PL_DC: this.lstPL_DC,
                    P_TRTYPE: this.lstTrType,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME,
                    P_BIZ_NM: BizPlace_info.LOC_NM,
                    P_BIZ_TAX: BizPlace_info.TAX_CD,
                    P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
            }
            var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
        },
        BuildDynamicHeader(p_table_nm) {
            let header = [];
            if (p_table_nm == "TLG_IT_ITEM") {
                header = [{
                        dataField: "ITEM_CODE",
                        caption: this.codeLabel,
                    },
                    {
                        dataField: "ITEM_NAME",
                        caption: this.nameLabel,
                    },
                    {
                        dataField: "UOM",
                        caption: this.$t("uom"),
                    },
                    {
                        dataField: "ITEMGRP_NAME",
                        caption: this.$t("item_grp"),
                    },
                    {
                        dataField: "DESCRIPTION",
                        caption: this.$t("description"),
                    }

                ];
                return header;
            }
        },
        onSelectItemInfo(item) {
            if (item.PK !== undefined || item.PK !== "") {
                //if (this.$refs.grdItemInfo_N.getSelectRowsData()[0].PK.length == 0)  _rowstatus: 'i'
                /* this.$refs.grdItemInfo_N.setCellSelected("TCO_ITEM_PK",  item[0].PK)  		                 this.$refs.grdItemInfo_N.setCellSelected("ITEM_CODE",    item[0].ITEM_CODE)           
                 this.$refs.grdItemInfo_N.setCellSelected("ITEM_NAME",    item[0].ITEM_NAME)           
                 this.$refs.grdItemInfo_N.setCellSelected("ATTRIBUTE2",   item[0].ITEM_NAME)           
                 this.$refs.grdItemInfo_N.setCellSelected("WH_NAME",      item[0].WH_NAME)             
                 this.$refs.grdItemInfo_N.setCellSelected("TIN_WAREHOUSE_PK",item[0].TLG_IN_STORAGE_PK)
                 this.$refs.grdItemInfo_N.setCellSelected("ITEM_UOM",     item[0].UOM)  */

                this.txtItem_CD = item.ITEM_CODE;
                this.txtItem_NM = item.ITEM_NAME;
                this.txtItem_PK = item.PK;
                this.l_txtItem = item.ITEM_CODE + ' - ' + item.ITEM_NAME;
            }
        },
        async getBizCenter() {
            this.bizCenterList = [];
            const dso_bizcenter_list = {
                type: 'list',
                selpro: 'AC_SEL_BIZ_BY_COMPANY',
                para: [this.selectedCompany]
            }
            this.bizCenterList = await this._dsoCall(dso_bizcenter_list, 'select', false)
            if (this.bizCenterList.length > 0) {
                this.lstBizCenter = this.bizCenterList[0].PK;
            }
        },
    }
}
</script>
