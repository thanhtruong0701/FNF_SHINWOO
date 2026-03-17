<template>
  <div>
    <GwGridLayout flat no-gutters colsPerRow="1" containerHeight="auto" containerClass="py-1" @callBackHeight="parentHeight = $event">
      <BaseTabs colspan="12" @tabchanged="tabChanged" ref="tabsAccFrm">
        <BaseTab :name="$t('account_code_entry')" tabname="tabAccEntry" :eager="true">
          <GwGridLayout flat colspan="12" child dense colsPerRow="1" containerClass="px-1 py-0" containerHeight="auto" @callBackHeight="childrenHeight = $event">
            <!-- Left -->
            <GwGridLayout colspan="4" child dense colsPerRow="1" containerHeight="auto" @callBackHeight="childrenHeight = $event">
              <BaseSelect colspan="8" :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" acntoutline />
              <BaseDatePicker colspan="4" start :label="$t('date')" v-model="date" acntoutline />
              <BaseInput colspan="8" :label="$t('acc_code')" v-model="accCode" acntoutline />
              <GwFlexBox colspan="4">
                <BaseButton colspan="4" icon_type="search" :btn_text="$t('search')" @onclick="onTab1Search" :disabled="isProcessing" />
              </GwFlexBox>
              <v-card colspan="12" outlined tile class="overflow-y-overlay" :height="_calculateHeight(childrenHeight, 80)" :max-height="_calculateHeight(childrenHeight, 80)">
                <v-treeview
                  dense
                  open-all
                  :open="listTreeAcc"
                  hoverable
                  class="pointer text-caption"
                  :active.sync="active"
                  item-key="PK"
                  item-text="FORM_NM"
                  :items="listTreeAcc"
                  item-children="childMenu"
                  activatable
                  transition
                  return-object
                  @update:active="onSelectAccNode"
                >
                  <template v-slot:prepend="{ item, open }">
                    <v-icon v-if="item.LEAF === 0">{{ open ? "mdi-folder-plus" : "mdi-folder-plus" }}</v-icon>
                    <v-icon v-else>mdi-folder</v-icon>
                  </template>
                </v-treeview>
              </v-card>
            </GwGridLayout>
            <!-- Right -->
            <GwGridLayout flat colspan="8" child dense colsPerRow="1" containerHeight="auto" @callBackHeight="childrenHeight = $event">
              <!-- Row 1 -->
              <BaseInput colspan="2" readonly :label="$t('upper_acc_cd')" v-model="upperAccCode" acntoutline />
              <BaseInput colspan="3" readonly :label="$t('upper_acc_nm')" v-model="upperAccName" acntoutline />
              <GwFlexBox colspan="3">
                <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="openItemTypeAccDialog">
                  <v-icon>mdi-image-filter-none</v-icon>
                </v-btn>
                <BaseCheckbox :label="$t('active')" v-model="chkActive" true-value="Y" false-value="N" />
              </GwFlexBox>
              <GwFlexBox colspan="4">
                <BaseButton icon_type="add_new" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onAddTab1" />
                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onSaveTab1" />
                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDeleteTab1" />
              </GwFlexBox>
              <!-- Row 2 -->
              <BaseInput colspan="2" readonly :label="$t('ac_code2')" v-model="accountCode" />
              <BaseInput colspan="2" v-model="txt_ACCD1" acntoutline @change="onEditAccCD" mandatory />
              <BaseInput colspan="2" v-model="txt_ACCD2" acntoutline @change="onEditAccCD" />
              <BaseInput colspan="2" v-model="txt_ACCD3" acntoutline @change="onEditAccCD" />
              <BaseInput colspan="2" v-model="txt_ACCD4" acntoutline @change="onEditAccCD" />
              <BaseSelect colspan="2" :label="$t('level')" v-model="selectedLevel" :lstData="listLevel" item-text="NAME" item-value="CODE" acntoutline />
              <!-- Row 3 -->
              <div v-if="false">
                <v-text-field dense v-model="txt_ACCD5" clearable hide-details @change="onEditAccCD"></v-text-field>
                <v-text-field dense v-model="txt_ACCD6" clearable hide-details @change="onEditAccCD"></v-text-field>
                <v-text-field dense v-model="txt_ACCD7" clearable hide-details @change="onEditAccCD"></v-text-field>
                <v-text-field dense v-model="txt_ACCD8" clearable hide-details @change="onEditAccCD"></v-text-field>
                <v-text-field dense v-model="txt_ACCD9" clearable hide-details @change="onEditAccCD"></v-text-field>
                <v-text-field dense v-model="txt_ACCD10" clearable hide-details @change="onEditAccCD"></v-text-field>
              </div>
              <!-- Row 4 -->
              <BaseInput colspan="5" v-model="accountName" :label="$t('acc_name')" acntoutline mandatory />
              <BaseInput colspan="3" v-model="shortedAcNM" acntoutline :label="$t('short_acnm')" mandatory />
              <BaseSelect colspan="4" :label="$t('currency')" v-model="selectedCcy" :lstData="listCcy" item-text="NAME" item-value="CODE" acntoutline />
              <!-- Row 5 -->
              <BaseInput colspan="8" v-model="localACNM" acntoutline :label="$t('local_acnm')" mandatory />
              <BaseSelect colspan="4" :label="$t('bal_type')" v-model="selBalType" :lstData="listBalType" item-text="NAME" item-value="CODE" acntoutline />
              <!-- Row 6 -->
              <BaseInput colspan="8" v-model="korACNM" acntoutline :label="$t('kor_acnm')" mandatory />
              <BaseSelect colspan="4" :label="$t('postsum_actype')" v-model="selPostSum" :lstData="listPostSum" item-text="NAME" item-value="CODE" acntoutline @change="onSelectSummaryOrPosting" />
              <!-- Row 7 -->
              <BaseInput colspan="8" v-model="descEng" acntoutline :label="$t('desc')" />
              <BaseSelect colspan="4" :label="$t('rpt_type')" v-model="selRptType" :lstData="listRptType" item-text="NAME" item-value="CODE" acntoutline />
              <!-- Row 8 -->
              <BaseInput colspan="6" v-model="localDesc" acntoutline :label="$t('local_desc')" />
              <BaseInput colspan="6" v-model="korDesc" acntoutline :label="$t('korea_desc')" />
              <!-- Row 9 -->
              <v-card colspan="12" flat tile class="overflow-y-overlay" :height="_calculateHeight(childrenHeight, 58)" :max-height="_calculateHeight(childrenHeight, 58)">
                <BaseTabs colspan="12" ref="tabsSub">
                  <BaseTab :name="$t('item_control')" tabname="tabItemControl" :eager="true">
                    <GwGridLayout flat colspan="12" child dense colsPerRow="1" containerHeight="auto" @callBackHeight="childrenHeight = $event">
                      <BaseCheckbox colspan="6" :label="$t('customer')" v-model="chkCustomer" true-value="Y" false-value="N" />
                      <BaseCheckbox colspan="6" :label="$t('cust_bal')" v-model="chkCustBal" true-value="Y" false-value="N" />
                      <BaseCheckbox colspan="6" :label="$t('prof_cost')" v-model="chkProfCost" true-value="Y" false-value="N" />
                      <BaseCheckbox colspan="6" :label="$t('budget')" v-model="chkBudget" true-value="Y" false-value="N" />
                      <BaseCheckbox colspan="6" :label="$t('budget_ctrl')" v-model="chkBudgetCtrl" true-value="Y" false-value="N" />
                      <BaseCheckbox colspan="6" :label="$t('emp_control')" v-model="chkEmpCtrl" true-value="Y" false-value="N" />
                      <BaseCheckbox colspan="6" :label="$t('bank_ctrl')" v-model="chkBankCtrl" true-value="Y" false-value="N" />
                      <BaseCheckbox colspan="6" :label="$t('off_balsheet_acc')" v-model="chkOffBalSheetAcc" true-value="O" false-value="I" />
                      <BaseCheckbox colspan="6" :label="$t('card_ctrl')" v-model="chkCardCtrl" true-value="Y" false-value="N" />
                    </GwGridLayout>
                  </BaseTab>
                  <BaseTab :name="$t('item_account')" tabname="tabItemAccount" :eager="true">
                    <GwGridLayout flat colspan="12" child dense colsPerRow="1" containerHeight="auto" @callBackHeight="childrenHeight = $event">
                      <!-- Row 1 -->
                      <div colspan="8" class="d-flex justify-end"></div>
                      <GwFlexBox colspan="4">
                        <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="isProcessing || disabledItemAcc || this.accPK == ''" @onclick="onAddItemAccount" />
                        <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing || this.accPK == ''" @onclick="onDeleteItemAccount" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing || this.accPK == ''" @onclick="onSaveItemAccount" />
                      </GwFlexBox>
                      <!-- Row 2 -->
                      <DxDataGrid
                        colspan="12"
                        column-resizing-mode="widget"
                        key-expr="PK"
                        ref="gridItemAcc"
                        :allow-column-resizing="true"
                        :column-auto-width="true"
                        :data-source="listItemAcc"
                        :height="_calculateHeight(childrenHeight, 40)"
                        :no-data-text="$t('no_data')"
                        :show-borders="true"
                        :show-column-lines="true"
                        :show-row-lines="true"
                        :hoverStateEnabled="true"
                        @row-updated="checkUpdItemAcc"
                        @selection-changed="selectionItemAcc"
                      >
                        <DxColumn cell-template="itemname-template" :allow-editing="false" data-field="ITEM_NM" :caption="$t('ab_itemnm')"></DxColumn>
                        <DxColumn cell-template="itemname-template" :allow-editing="false" data-field="ITEM_LNM" :caption="$t('ab_itemlnm')"></DxColumn>
                        <DxColumn data-field="TAC_ABITEM_ALIAS" :caption="$t('ab_itemalias')"></DxColumn>
                        <DxColumn data-field="TAC_ABITEM_LALIAS" :caption="$t('ab_itemlalias')"></DxColumn>
                        <DxColumn data-field="DRCR_TYPE" :caption="$t('drcr')">
                          <DxLookup display-expr="NAME" value-expr="CODE" :data-source="listDrCrItemAcc" />
                          <DxRequiredRule :message="$t('please_select_a_value', 'common')" />
                        </DxColumn>
                        <DxColumn data-field="MANDATORY_YN" cell-template="mandatory-yn-template" :allow-editing="false" :caption="$t('mandatory_yn')"></DxColumn>
                        <DxColumn data-field="REMAINED_YN" :caption="$t('bal_yn')" :allow-editing="false" cell-template="remained-yn-template"></DxColumn>
                        <DxColumn data-field="PRINTABLE_YN" :caption="$t('print_yn')" :allow-editing="false" cell-template="printable-yn-template"></DxColumn>

                        <template #itemname-template="{ data }">
                          <div class="empty-cell" @dblclick="openItemAccDialog(data.data)">
                            {{ data.value }}
                          </div>
                        </template>

                        <template #mandatory-yn-template="{ data }">
                          <input class="mx-2" type="checkbox" :checked="data.value === 'Y' ? true : false" @change="valueChanged($event.target.checked, data.column.dataField, data.data.PK)" />
                        </template>

                        <template #remained-yn-template="{ data }">
                          <input class="mx-2" type="checkbox" :checked="data.value === 'Y' ? true : false" @change="valueChanged($event.target.checked, data.column.dataField, data.data.PK)" />
                        </template>

                        <template #printable-yn-template="{ data }">
                          <input class="mx-2" type="checkbox" :checked="data.value === 'Y' ? true : false" @change="valueChanged($event.target.checked, data.column.dataField, data.data.PK)" />
                        </template>

                        <DxSelection mode="multiple" show-check-boxes-mode="none" />
                        <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                        <DxScrolling mode="infinite" />
                      </DxDataGrid>
                    </GwGridLayout>
                  </BaseTab>
                  <BaseTab :name="$t('item_type')" tabname="tabItemType" :eager="true">
                    <GwGridLayout flat colspan="12" child dense colsPerRow="1" containerHeight="auto" @callBackHeight="childrenHeight = $event">
                      <BaseSelect colspan="3" :label="$t('pl_type')" v-model="selPLType" :lstData="cboPLType" item-text="NAME" item-value="CODE" />
                      <BaseInput colspan="3" v-model="itemTypeDesc" acntoutline :label="$t('itemtype_desc')" />
                      <date-picker colspan="3" :label="$t('fromdate')" :defaultType="''" @returnValue="date1 = $event"></date-picker>
                      <date-picker colspan="3" :label="$t('todate')" :defaultType="''" @returnValue="date2 = $event"></date-picker>
                    </GwGridLayout>
                  </BaseTab>
                  <BaseTab :name="$t('balance')" tabname="tabBalance" :eager="true">
                    <BaseInput colspan="12" v-model="currBal" acntoutline :label="$t('curr_bal')" />
                  </BaseTab>
                </BaseTabs>
              </v-card>
            </GwGridLayout>
          </GwGridLayout>
        </BaseTab>
        <BaseTab :name="$t('account_code_inquiry')" tabname="tabAccInquiry" :eager="true">
          <GwGridLayout colspan="12" child dense colsPerRow="1" containerHeight="auto" @callBackHeight="childrenHeight = $event">
            <BaseSelect colspan="2" :label="$t('company')" v-model="selectedCompany2" :lstData="companyList" item-text="TEXT" item-value="PK" acntoutline />
            <BaseInput colspan="1" :label="$t('acc_code')" v-model="accCode2" acntoutline />
            <BaseInput colspan="2" :label="$t('acc_name')" v-model="accName2" acntoutline readonly />
            <GwFlexBox colspan="3">
              <BaseButton icon_type="popup" :btn_text="$t('popup')" :disabled="isProcessing" @onclick="openAccDialog" />
              <BaseButton icon_type="reset" :btn_text="$t('reset')" :disabled="isProcessing" @onclick="onResetSearchTab2" />
              <BaseCheckbox colspan="1" :label="$t('use_yn')" v-model="chkUserYN" true-value="Y" false-value="N" />
            </GwFlexBox>
            <GwFlexBox colspan="4">
              <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onTab2Search" :disabled="isProcessing" />
              <BaseButton icon_type="add_new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="onAddTab2" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDeleteTab2" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onSaveTab2" />
              <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onExcel" />
            </GwFlexBox>
            <DataGridView
              colspan="12"
              :max_height="limitHeight"
              ref="gridTab2"
              :header="[
                { dataField: 'UAC_CD', caption: this.$t('upper_acc_cd'), width: '100', allowEditing: true },
                { dataField: 'AC_CD', caption: this.$t('acc_code'), allowEditing: true },
                { dataField: 'AC_NM', caption: this.$t('acc_name'), allowEditing: true },
                { dataField: 'AC_LNM', caption: this.$t('local_acnm'), allowEditing: true },
                { dataField: 'AC_KNM', caption: this.$t('kor_acnm'), allowEditing: true },
                { dataField: 'DRCR_TYPE', caption: this.$t('bal_type'), allowEditing: true },
                { dataField: 'LEAF_YN', caption: this.$t('postsum_actype'), allowEditing: true },
                { dataField: 'CARRY_YN', caption: this.$t('rpt_carry_yn'), allowEditing: true },
                { dataField: 'AC_LEVEL', caption: this.$t('level'), allowEditing: true },
                { dataField: 'CUST_YN', caption: this.$t('customer'), allowEditing: true },
                { dataField: 'CUST_REMYN', caption: this.$t('cust_bal'), allowEditing: true },
                { dataField: 'PL_YN', caption: this.$t('prof_cost'), allowEditing: true },
                { dataField: 'USE_YN', caption: this.$t('use_yn'), allowEditing: true },
              ]"
              sel_procedure="AC_SEL_6015010_ACC_INQUIRY"
              upd_procedure="ac_upd_6015010_AccInq_Paste"
              :struct_obj="['PK', 'UAC_CD', 'AC_CD', 'AC_NM', 'AC_LNM', 'AC_KNM', 'DRCR_TYPE', 'LEAF_YN', 'CARRY_YN', 'AC_LEVEL', 'CUST_YN', 'CUST_REMYN', 'PL_YN', 'TCO_COMPANY_PK']"
              select_mode="MultipleHideBox"
              :update_paras="['PK', 'UAC_CD', 'AC_CD', 'AC_NM', 'AC_LNM', 'AC_KNM', 'DRCR_TYPE', 'LEAF_YN', 'CARRY_YN', 'AC_LEVEL', 'CUST_YN', 'CUST_REMYN', 'PL_YN', 'TCO_COMPANY_PK', 'USE_YN']"
              :paste_cols="['UAC_CD', 'AC_CD', 'AC_NM', 'AC_LNM', 'AC_KNM', 'DRCR_TYPE', 'LEAF_YN', 'CARRY_YN', 'AC_LEVEL', 'CUST_YN', 'CUST_REMYN', 'PL_YN', 'TCO_COMPANY_PK']"
              :auto_load="false"
              :default_value="{ TCO_COMPANY_PK: this.selectedCompany2 }"
              :filter_paras="[this.selectedCompany2, this.accCode2, this.chkUserYN]"
              @onSelectionChanged="selectionGridTab2"
              @onRowPrepared="onFillBackgroundAccCodeInq"
            />
          </GwGridLayout>
        </BaseTab>
        <BaseTab :name="$t('account_code_vas_ifrs')" tabname="tabVasIfrs" :eager="true" :isDisabled="true">
          <GwGridLayout colspan="12" child dense colsPerRow="1" containerHeight="auto" @callBackHeight="childrenHeight = $event">
            <BaseSelect colspan="3" :label="$t('company')" v-model="selectedCompany3" :lstData="companyList" item-text="TEXT" item-value="PK" acntoutline />
            <BaseInput colspan="3" :label="$t('acc_code')" v-model="accCode3" acntoutline />
            <BaseInput colspan="3" :label="$t('acc_name')" v-model="accName3" acntoutline readonly />
            <GwFlexBox colspan="3">
              <BaseButton icon_type="popup" :btn_text="$t('popup')" :disabled="isProcessing" @onclick="openAccDialogTab3" />
              <BaseButton icon_type="reset" :btn_text="$t('reset')" :disabled="isProcessing" @onclick="onResetSearchTab3" />
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onTab3Search" />
            </GwFlexBox>
            <DxDataGrid
              colspan="12"
              :max_height="limitHeight"
              column-resizing-mode="widget"
              key-expr="PK"
              ref="gridTab3"
              :allow-column-resizing="true"
              :column-auto-width="true"
              :data-source="listGridTab3"
              :height="limitHeight"
              :no-data-text="$t('no_data')"
              :show-borders="true"
              :show-column-lines="true"
              :show-row-lines="true"
              :selection="{ mode: 'single' }"
              :hover-state-enabled="true"
              :onRowPrepared="onRowPreparedAccCodeIFRS"
              @selection-changed="selectionGridTab3"
            >
              <DxColumn :caption="$t('acc_vas_header')">
                <DxColumn :caption="$t('upper_acc_cd')" data-field="UAC_CD" />
                <DxColumn :caption="$t('acc_code')" data-field="AC_CD" />
                <DxColumn :caption="$t('acc_name')" data-field="AC_NM" />
              </DxColumn>

              <DxColumn :caption="$t('acc_ifrs_header')">
                <DxColumn data-field="IFRS_ACCD" :caption="$t('acc_code')"></DxColumn>
                <DxColumn :caption="$t('acc_name')" data-field="IFRS_ACNM" />
              </DxColumn>

              <DxColumn :caption="$t('desc')" data-field="DESCRIPTION"></DxColumn>

              <DxScrolling mode="infinite" />
            </DxDataGrid>
          </GwGridLayout>
        </BaseTab>
      </BaseTabs>
    </GwGridLayout>
    <account-dialog ref="accountDialog" @returnAccountInfo="getUppAccDialog"></account-dialog>
    <account-dialog ref="accountDialog2" @returnAccountInfo="getAccCodeItem"></account-dialog>
    <account-dialog ref="accountDialog3" @returnAccountInfo="getAccCodeAccCodeIFRS"></account-dialog>
    <itemaccount-dialog ref="dlgItemAcc" @returnItemAccountInfo="returnItemAccountInfo"></itemaccount-dialog>
    <delete-dialog ref="deleteDialog1" :deleteProps="deleteProps1" @returnDeletedItem="removeDeletedItem1"></delete-dialog>
    <delete-dialog ref="deleteAccCodeInq" :deleteProps="deletePropsTab2" @returnDeletedItem="removeAccCodeInq"></delete-dialog>
    <delete-dialog ref="deleteDialog3" :deleteProps="deleteProps3" @returnDeletedItem="removeDeletedItem3"></delete-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <GwLoading :visible="showLoading" />
  </div>
</template>

<script>
import listToTree from "list-to-tree-lite";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import DeleteDialog from "@/components/dialog/DeleteDialog.vue";
import AccountDialog from "@/components/dialog/AccountDialog.vue";
import ItemAccountDialog from "@/components/dialog/ItemAccountDialog.vue";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from "@/components/control/DatePicker.vue";
import DataGridView from "@/components/control/DataGridView.vue";
import { exportDataGrid } from "devextreme/excel_exporter";
import saveAs from "file-saver";
import ExcelJS from "exceljs";
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",

  components: {
    CellGridCheckbox,
    "account-dialog": AccountDialog,
    "delete-dialog": DeleteDialog,
    "itemaccount-dialog": ItemAccountDialog,
    "date-picker": DatePicker,
    DataGridView,
    AlertDialog,
  },

  data: () => ({
    //account dialog
    showLoading: false,
    accountDialog: false,
    itemAccountDialog: false,
    childrenHeight: 0,
    // Tab 1
    // searched fields
    date: "",
    menu: false,
    selectedCompany: "",
    accCode: "",
    listTreeAcc: [],
    selectedAccNode: [],
    active: [],

    //data source
    companyList: [],
    listLevel: [],
    listCcy: [],
    listDrCrItemAcc: [],

    listBalType: [
      {
        CODE: "D",
        NAME: "Debit",
      },
      {
        CODE: "C",
        NAME: "Credit",
      },
    ],
    listPostSum: [
      {
        CODE: "Y",
        NAME: "Posting",
      },
      {
        CODE: "N",
        NAME: "Summary",
      },
    ],
    listRptType: [
      {
        CODE: "Y",
        NAME: "Balance Sheet",
      },
      {
        CODE: "N",
        NAME: "Profit & Loss",
      },
    ],

    //data source grids
    listItemAcc: [],
    listGridTab2: [],
    listGridTab3: [],

    //Process
    //selected tab Parent
    tab: "",
    //select tab Sub
    tabSub: "",

    //render treeview
    isRendering: false,
    //Processing button
    isProcessing: false,
    //Selection mode
    selectionMode: "single",

    //Models
    accPK: "",
    accountCodeDtl: [],
    upperAccCode: "",
    upperAccName: "",
    upperAccPK: "",
    chkActive: "Y",
    accountCode: "",
    txt_ACCD1: "",
    txt_ACCD2: "",
    txt_ACCD3: "",
    txt_ACCD4: "",
    selectedLevel: "",
    txt_ACCD5: "",
    txt_ACCD6: "",
    txt_ACCD7: "",
    txt_ACCD8: "",
    txt_ACCD9: "",
    txt_ACCD10: "",
    accountName: "",
    shortedAcNM: "",
    selectedCcy: "%",
    localACNM: "",
    selBalType: "",
    korACNM: "",
    selPostSum: "",
    descEng: "",
    selRptType: "",
    localDesc: "",
    korDesc: "",
    chkCustomer: "N",
    chkCustBal: "N",
    chkProfCost: "N",
    chkBudget: "N",
    chkBudgetCtrl: "N",
    chkEmpCtrl: "N",
    chkBankCtrl: "N",
    chkOffBalSheetAcc: "I",
    chkCardCtrl: "N",
    itemTypeDesc: "",
    currBal: "",
    selPLType: "",
    selBudgetType: "",
    selAcType: "",
    selAcGrp: "",

    //Tab Item Account selected PK
    selItemAccPK: "",
    selectedItemAccRowIdx: "",

    //selected row tab Item Account
    selectedItemAcc: [],
    selectedItemAccKeys: [],
    disabledItemAcc: false,

    //selected account code entry tab 1
    selectedAccCodeEntry: [],

    // tab 2 Account Code Inquiry
    defaultParas: null,
    selectedCompany2: "",
    accCode2: "",
    accName2: "",
    chkUserYN: "Y",
    selectedAccCodeInqKeys: [],
    cbo_ReportExcel: [],

    // tab 3
    selectedCompany3: "",
    accCode3: "",
    accName3: "",

    // tab Item Type from date and to date
    menu1: false,
    date1: "",
    menu2: false,
    date2: "",

    //Delete Dialog
    deleteProps1: [],
    deletePropsTab2: [],
    deleteProps3: [],

    selectedAcCDTab1: [],
    bookCcy: "VND",
    cboPLType: [],
  }),

  created() {
    this.getCompanyList();
    const v_User = this.getUser;
    this.getListLevel();
    this.getListCcy();
    this.getListDrCrItemAcc();
    this.getBookCcy();
  },
  watch: {
    selectedCompany(val) {
      if (val) {
        const commoncode = this._getCommonCode3(["ACAB0160"], this.selectedCompany);
        this.cboPLType = commoncode[0];
        if (this.cboPLType && this.cboPLType.length > 0) {
          this.selPLType = this.cboPLType[0].CODE;
        }
      }
    },
  },
  computed: {
    getUser: function () {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 220;
    },
    limitHeightItem() {
      return this.windowHeight - 650;
    },
  },

  mounted() {
    const user = this.getUser;
    this.selectedCompany = user.TCO_COMPANY_PK;
    this.selectedCompany2 = user.TCO_COMPANY_PK;
    this.selectedCompany3 = user.TCO_COMPANY_PK;
    this.onTab1Search();
  },

  methods: {
    tabChanged(val) {},
    selectionGridTab3() {
      let i = 1;
    },

    addNewAccCdInq() {},
    async onExcel() {
      this.showLoading = true;
      try {
        //var report_info = this.cbo_ReportExcel.find(x => x.CODE == this.sel_ReportExcel); cbo_excell;
        const cbo_ReportExcel = await this._getCommonCode("ACRPT01", "");
        var company_info = this.companyList.find((x) => x.PK == this.selectedCompany2);
        var report_info = cbo_ReportExcel.find((x) => x.CODE == "6015010_T2");
        if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
          this.showLoading = false;
          var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
          this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
          return;
        }
        //this.accCode2 ? this.accCode2.trim() : "";
        var param = [
          {
            P_RPT_ID: report_info.VAL1,
            P_RPT_URL: report_info.VAL2,
            P_RPT_FILE: report_info.VAL3,
            P_COMP_ID: company_info.PARTNER_ID,
            P_COMP_NM: company_info.TEXT,
            P_COMP_TAX: company_info.TAX_CODE,
            P_COMP_ADD: company_info.ADDR1,
            P_COMPANY: this.selectedCompany2,
            P_ACC_CODE: this.accCode2 ? this.accCode2.trim() : "",
            P_ACC_NAME: this.accName2,
            P_USE_YN: this.chkUserYN,
          },
        ];
        var file_nm = "RPT" + "_" + report_info.CODE + "_" + this.getUser.USER_ID + ".xlsx";
        var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

        try {
          const result = await this.$axios.$get(url_path, {
            responseType: "blob",
            params: {
              para: param,
            },
          });
          if (result) {
            this.showLoading = false;
            this._ExcelSaveAs(result, file_nm);
          } else {
            this.showLoading = false;
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
        } catch (e) {
          this.showLoading = false;
          this.showNotification("danger", e.message, "", 4000);
        }
        this.showLoading = false;
      } catch (e) {
        this.showLoading = false;
      }
    },
    //***************************************Tab Account Code VAS-IFRS********************************************* */
    onResetSearchTab3() {
      this.accCode3 = "";
      this.accName3 = "";
    },

    openAccDialogTab3() {
      this.$refs.accountDialog3.dialogIsShow = true;
    },

    getAccCodeAccCodeIFRS(item) {
      this.accCode3 = item.AC_CD;
      this.accName3 = item.AC_NM;
    },

    onRowPreparedAccCodeIFRS(e) {
      if (e.rowType == "data") {
        if (e.data.AC_LEVEL === "1") {
          e.rowElement.style.backgroundColor = "#E9967A";
        } else if (e.data.LEAF_YN === "N") {
          e.rowElement.style.backgroundColor = "#00FF87";
        }
      }
    },

    onTab3Search() {
      this.getAccCodeInq();
    },

    removeDeletedItem3() {
      let i = 1;
    },

    async getAccCodeInq() {
      let pa = [];

      let p_com_pk = this.selectedCompany3 ? this.selectedCompany3 : "";

      let p_accd = this.accCode3 ? this.accCode3.trim() : "";

      pa = [p_com_pk, p_accd];

      const dso = {
        type: "grid",
        selpro: "ac_sel_6015010_accifrs_inqui",
        para: pa, //type array[]
      };
      this.listGridTab3 = await this._dsoCall(dso, "select", false);
    },

    //***************************************Tab Account Code Inquiry******************************/

    getAccCodeItem(item) {
      this.accCode2 = item.AC_CD;
      this.accName2 = item.AC_NM;
    },

    openAccDialog() {
      this.$refs.accountDialog2.dialogIsShow = true;
    },

    selectionGridTab2({ selectedRowsData }) {
      this.selectedAccCodeInqKeys = selectedRowsData.map((x) => x.PK);
    },

    checkUpdGridTab2(data) {
      if (!data.cancel) {
        if (data.data._rowstatus !== "i") {
          data.data._rowstatus = "u";
        }
      }
    },

    removeAccCodeInq(deletedItemPK, arrayName) {
      //this.onTab2Search();
      // if (deletedItemPK && arrayName) {
      //   const idx = this.listGridTab2.findIndex(x => x.PK === deletedItemPK);
      //   if (idx > -1) {
      //     this.listGridTab2.splice(idx, 1);
      //   }
      // }
      // let i = 1;
      this.onSaveTab2();
    },

    onDeleteTab2() {
      this.$refs.gridTab2.deleteRows();
    },

    onAddTab2() {
      this.$refs.gridTab2.addRowStruct(
        {
          PK: "",
          UAC_CD: "",
          AC_CD: "",
          AC_NM: "",
          AC_LNM: "",
          AC_KNM: "",
          DRCR_TYPE: "",
          LEAF_YN: "",
          CARRY_YN: "",
          AC_LEVEL: "",
          CUST_YN: "",
          CUST_REMYN: "",
          PL_YN: "",
          PL_TYPE: "",
          BUDGET_YN: "",
          BUDGET_TYPE: "",
          BGCON_YN: "",
          TCO_COMPANY_PK: this.selectedCompany2,
          USE_YN: "",
        },
        1
      );
    },

    onSaveTab2() {
      this.$refs.gridTab2.saveData();
    },

    onFillBackgroundAccCodeInq(e) {
      if (e.rowType == "data") {
        if (e.data.AC_LEVEL === "1") {
          e.rowElement.style.backgroundColor = "#E9967A";
        } else if (e.data.LEAF_YN === "N") {
          e.rowElement.style.backgroundColor = "#00FF87";
        }
      }
    },

    onTab2Search() {
      let p_ac_cd = this.accCode2 ? this.accCode2.trim() : "";
      let pa = [this.selectedCompany2, p_ac_cd];
      this.$refs.gridTab2.loadData();
      // this.getListAccCodeInq(pa);
    },

    async getListAccCodeInq(paramsData) {
      const dso = {
        type: "grid",
        selpro: "AC_SEL_6015010_ACC_INQUIRY",
        para: paramsData,
      };
      this.listGridTab2 = await this._dsoCall(dso, "select", false);

      this.$refs.gridTab2.instance.clearSelection();
    },

    //****************************************Tab Account Code Entry *****************************

    partListToTree(dataList) {
      let v_treeView = [];

      for (var i = 0; i < 1; i++) {
        let v_Item = dataList[i];
        let v_Node = {
          PK: v_Item.PK,
          FORM_NM: v_Item.FORM_NM,
          P_PK: v_Item.P_PK,
          LVL: v_Item.LVL,
          childMenu: [],
        };
        v_treeView.push(v_Node);
      }
      //console.log(v_treeView)

      for (var i = 1; i < dataList.length; i++) {
        let v_Pac_PK = dataList[i].P_PK;
        let v_PK = dataList[i].PK;

        let v_Parent = v_treeView.find((x) => x.PK === v_Pac_PK);

        if (v_Parent) {
          v_Parent.childMenu.push({
            PK: v_PK,
            FORM_NM: dataList[i].FORM_NM,
            P_PK: v_Pac_PK,
            LVL: dataList[i].LVL,
            childMenu: [],
          });
        }
      }

      return v_treeView;
    },

    //set disabled cho not Add trong Item Account
    onSelectSummaryOrPosting() {
      if (this.selPostSum === "Y") this.disabledItemAcc = false;
      else this.disabledItemAcc = true;
    },

    //selectionChanged grid Item Account
    selectionItemAcc({ selectedRowsData }) {
      this.selectedItemAccKeys = selectedRowsData.map((x) => x.PK);
    },

    async onSaveItemAccount() {
      const dataIsModified = this.listItemAcc.some((x) => x._rowstatus !== "");

      if (dataIsModified) {
        this.$refs.gridItemAcc.instance.saveEditData();

        const dso = {
          type: "grid",
          selpro: "ac_sel_6015010_abacctitem",
          updpro: "ac_upd_6015010_abacctitem",
          para: [this.accPK],
          elname: ["_rowstatus", "PK", "TAC_ABACCTCODE_PK", "TAC_ABITEM_PK", "TAC_ABITEM_ALIAS", "TAC_ABITEM_LALIAS", "DRCR_TYPE", "MANDATORY_YN", "REMAINED_YN", "PRINTABLE_YN"],
          requirecol: ["DRCR_TYPE"],
          data: this.listItemAcc,
        };
        const result = await this._dsoCall(dso, "update", true);
        if (result) {
          this.listItemAcc = result;
        }
        this.$refs.gridItemAcc.instance.clearSelection();
      }
    },

    onDeleteItemAccount() {
      //alert('test')

      for (let i = 0; i < this.listItemAcc.length; i++) {
        const v_row = this.listItemAcc[i];

        for (let j = 0; j < this.selectedItemAccKeys.length; j++) {
          const v_PK = this.selectedItemAccKeys[j];

          if (v_PK === v_row.PK) {
            if (v_row._rowstatus !== "d") {
              v_row._rowstatus = "d";

              this.setMarkedDeleteRowColor("gridItemAcc", true, i);
            }
          }
        }
      }
    },

    // open Item Account Dialog
    openItemAccDialog(item) {
      this.$refs.dlgItemAcc.dialogIsShow = true;

      this.selectedItemAcc = {
        ...item,
      };
    },
    returnItemAccountInfo(items) {
      console.log("returnItemAccountInfo");
      if (items.length) {
        items.forEach((item) => {
          // Replace items that exist
          const itemAccIdx = this.listItemAcc.findIndex((x) => x.PK === this.selectedItemAcc.PK);
          if (itemAccIdx > -1) {
            if (!this.listItemAcc[itemAccIdx]._rowstatus) {
              this.listItemAcc[itemAccIdx]._rowstatus = "u";
            }
            this.listItemAcc[itemAccIdx].ITEM_NM = item.ITEM_NM;
            this.listItemAcc[itemAccIdx].ITEM_LNM = item.ITEM_LNM;
            this.listItemAcc[itemAccIdx].TAC_ABITEM_PK = item.PK;
            this.listItemAcc[itemAccIdx].TAC_ABITEM_ALIAS = item.ITEM_NM;
            this.listItemAcc[itemAccIdx].TAC_ABITEM_LALIAS = item.ITEM_LNM;
            this.selectedItemAcc = "";
          }
          // Add new unexist items
          else {
            const newData = {
              _rowstatus: "i",
              PK: this._uniqueID(),
              TAC_ABACCTCODE_PK: this.accPK,
              ITEM_NM: item.ITEM_NM,
              ITEM_LNM: item.ITEM_LNM,
              TAC_ABITEM_PK: item.PK,
              TAC_ABITEM_ALIAS: item.ITEM_NM,
              TAC_ABITEM_LALIAS: item.ITEM_LNM,
              DRCR_TYPE: "A",
              MANDATORY_YN: "N",
              REMAINED_YN: "N",
              PRINTABLE_YN: "Y",
            };
            this.listItemAcc.unshift(newData);
          }
        });
      } else {
        // Replace items that exist
        const itemAccIdx = this.listItemAcc.findIndex((x) => x.PK === this.selectedUserPK);
        if (itemAccIdx > -1) {
          if (!this.listItemAcc[itemAccIdx]._rowstatus) {
            this.listItemAcc[itemAccIdx]._rowstatus = "u";
          }
          this.listItemAcc[itemAccIdx].ITEM_NM = items.ITEM_NM;
          this.listItemAcc[itemAccIdx].ITEM_LNM = items.ITEM_LNM;
          this.listItemAcc[itemAccIdx].TAC_ABITEM_PK = items.PK;
          this.listItemAcc[itemAccIdx].TAC_ABITEM_ALIAS = items.ITEM_NM;
          this.listItemAcc[itemAccIdx].TAC_ABITEM_LALIAS = items.ITEM_LNM;
          this.selectedItemAcc = "";
        }
      }
      console.log(this.listItemAcc);
    },

    // add item account tren grid
    onAddItemAccount() {
      this.listItemAcc.unshift({
        _rowstatus: "i",
        PK: this._uniqueID(),
        TAC_ABACCTCODE_PK: this.accPK,
        TAC_ABITEM_PK: "",
        ITEM_NM: "",
        ITEM_LNM: "",
        TAC_ABITEM_ALIAS: "",
        TAC_ABITEM_LALIAS: "",
        DRCR_TYPE: "A",
        MANDATORY_YN: "N",
        REMAINED_YN: "N",
        PRINTABLE_YN: "Y",
      });

      //this.$refs.gridItemAcc.instance.addRow()
    },

    // Check tren grid va set row status la u
    checkUpdItemAcc(data) {
      if (!data.cancel) {
        if (data.data._rowstatus !== "i") {
          data.data._rowstatus = "u";
        }
      }
    },

    valueChanged(e, colName, rowPK) {
      const newValue = e ? "Y" : "N";
      this.changeValue(newValue, colName, rowPK, true);
      if (colName === "REMAINED_YN") {
        if (e) {
          this.changeValue("Y", "MANDATORY_YN", rowPK, true);
        }
      }
    },

    changeValue(value, key, pk, isModified) {
      this.listItemAcc.map((item, index) => {
        if (item.PK === pk) {
          this.$set(item, key, value);
          if (isModified && item.PK) {
            if (item._rowstatus === "") {
              item._rowstatus = "u";
            }
          }
        }
      });
    },

    onSelectAccNode() {
      //this.listItemAcc = [];
      if (!this.active.length) {
        this.selectedAccNode = [];
        this.accPK = "";
      } else {
        this.selectedAccNode = {
          ...this.active[0],
        };
        this.accPK = this.selectedAccNode.PK;
        this.getAccountCodeByPK();
        //alert(this.accPK)
      }
    },

    //Get thong tin tu AccountDialog
    getUppAccDialog(item) {
      if (item) {
        //console.log(item)
        this.upperAccCode = item.AC_CD;
        this.upperAccName = item.AC_NM;
        this.upperAccPK = item.PK;
        //this.selectedLevel = item.AC_LEVEL
        this.selPostSum = "N";
        this.selBalType = item.DRCR_TYPE ? item.DRCR_TYPE : "";
        this.selRptType = item.CARRY_YN ? item.CARRY_YN : "";
        this.chkCustomer = item.CUST_YN === "Y" ? "Y" : "N";
        this.chkCustBal = item.CUST_REMYN === "Y" ? "Y" : "N";
        this.chkProfCost = item.PL_YN === "Y" ? "Y" : "N";

        this.selPLType = item.PL_TYPE ? item.PL_TYPE : "";
        this.selBudgetType = item.BUDGET_TYPE ? item.BUDGET_TYPE : "";
        this.selAcType = item.AC_TYPE ? item.AC_TYPE : "";
        this.selAcGrp = item.AC_GRP ? item.AC_GRP : "";
      } else {
        this.upperAccCode = "";
        this.upperAccName = "";
        this.upperAccPK = "";
        //this.selectedLevel = item.AC_LEVEL
        this.selPostSum = "N";
        this.selBalType = "";
        this.selRptType = "";
        this.chkCustomer = "N";
        this.chkCustBal = "N";
        this.chkProfCost = "N";

        this.selPLType = "";
        this.selBudgetType = "";
        this.selAcType = "";
        this.selAcGrp = "";
      }
    },

    //Mo accountDialog
    openItemTypeAccDialog() {
      this.$refs.accountDialog.dialogIsShow = true;
    },

    onEditAccCD() {
      let a = "";
      a = this.txt_ACCD1 ? this.txt_ACCD1 : "";
      a += this.txt_ACCD2 ? this.txt_ACCD2 : "";
      a += this.txt_ACCD3 ? this.txt_ACCD3 : "";
      a += this.txt_ACCD4 ? this.txt_ACCD4 : "";
      a += this.txt_ACCD5 ? this.txt_ACCD5 : "";
      a += this.txt_ACCD6 ? this.txt_ACCD6 : "";
      a += this.txt_ACCD7 ? this.txt_ACCD7 : "";
      a += this.txt_ACCD8 ? this.txt_ACCD8 : "";
      a += this.txt_ACCD9 ? this.txt_ACCD9 : "";
      a += this.txt_ACCD10 ? this.txt_ACCD10 : "";

      this.accountCode = a;
    },

    onDeleteTab1() {
      //alert('1')
      this.$refs.deleteDialog1.dialogIsShow = true;

      //this.deleteProps1 = []
      this.deleteProps1 = {
        proc: "ac_upd_6015010_acc_entry",
        para: [
          "d",
          this.accPK,
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
        ],
        arrayName: "ok",
      };
    },

    removeDeletedItem1(deletedItemPK, arrayName) {
      if (deletedItemPK > 0) {
        this.fillDataAccDetails([]);
        this.getTreeViewList();
      }
    },

    // add new free from Account Code Entry
    onAddTab1() {
      const v_Obj = this.selectedAcCDTab1;
      const v_LeafYN = v_Obj.LEAF_YN ? v_Obj.LEAF_YN.trim() : "";
      if (v_LeafYN === "N") {
        let newRow = {
          PK: Date.now(),
          PAC_CD: v_Obj.AC_CD,
          PAC_NM: v_Obj.AC_NM,
          AC_CD: "",
          AC_NM: "",
          AC_SNM: "",
          AC_LNM: "",
          AC_KNM: "",
          DRCR_TYPE: v_Obj.DRCR_TYPE,
          LEAF_YN: "Y",
          CARRY_YN: v_Obj.CARRY_YN,
          CUST_YN: v_Obj.CUST_YN,
          CUST_REMYN: v_Obj.CUST_REMYN,
          PL_YN: v_Obj.PL_YN,
          PL_TYPE: v_Obj.PL_TYPE,
          BUDGET_YN: v_Obj.BUDGET_YN,
          BUDGET_TYPE: v_Obj.BUDGET_TYPE,
          AC_TYPE: v_Obj.AC_TYPE,
          BGCON_YN: v_Obj.BGCON_YN,
          AC_LEVEL: (parseFloat(v_Obj.AC_LEVEL) + 1).toString(),
          REMARK: "",
          CURENT_BALANCE: 0,
          STD_DATE: "",
          END_DATE: "",
          USE_YN: "Y",
          AC_GRP: v_Obj.AC_GRP,
          PAC_PK: v_Obj.PK,
          LEVEL_MINUS: v_Obj.LEVEL_MINUS,
          TCO_COMPANY_PK: this.selectedCompany,
          EMP_YN: v_Obj.EMP_YN,
          BANK_YN: v_Obj.BANK_YN,
          CCY: this.bookCcy,
          AC_CD1: "",
          AC_CD2: "",
          AC_CD3: "",
          TAC_ABACCTCODE_IFRS_PK: "",
          DESCRIPTION: "",
          DESCRIPTION1: "",
          DESCRIPTION2: "",
          AC_CD4: "",
          AC_CD5: "",
          AC_CD6: "",
          AC_CD7: "",
          AC_CD8: "",
          AC_CD9: "",
          AC_CD10: "",
          AC_CD11: "",
          AC_TABLE_IO: v_Obj.AC_TABLE_IO,
          COMCARD_YN: v_Obj.COMCARD_YN,
          _rowstatus: "i",
        };
        this.selectedAccCodeEntry = newRow;
        this.selectedAcCDTab1 = {
          ...newRow,
        };
        this.fillDataAccDetails(this.selectedAcCDTab1);
      } else {
        this.showNotification("danger", this.$t("addchild_postingacc"));
      }
    },

    onTab1Search() {
      this.getTreeViewList();
    },

    fillDataAccDetails(data) {
      if (data) {
        const _rec = data;
        this.upperAccCode = _rec.PAC_CD ? _rec.PAC_CD : "";
        this.upperAccName = _rec.PAC_NM ? _rec.PAC_NM : "";
        this.upperAccPK = _rec.PAC_PK;
        this.chkActive = _rec.USE_YN ? _rec.USE_YN : "N";

        this.accountCode = _rec.AC_CD ? _rec.AC_CD : "";
        this.txt_ACCD1 = _rec.AC_CD1 ? _rec.AC_CD1 : "";
        this.txt_ACCD2 = _rec.AC_CD2 ? _rec.AC_CD2 : "";
        this.txt_ACCD3 = _rec.AC_CD3 ? _rec.AC_CD3 : "";
        this.txt_ACCD4 = _rec.AC_CD4 ? _rec.AC_CD4 : "";
        this.txt_ACCD5 = _rec.AC_CD5 ? _rec.AC_CD5 : "";
        this.txt_ACCD6 = _rec.AC_CD6 ? _rec.AC_CD6 : "";
        this.txt_ACCD7 = _rec.AC_CD7 ? _rec.AC_CD7 : "";
        this.txt_ACCD8 = _rec.AC_CD8 ? _rec.AC_CD8 : "";
        this.txt_ACCD9 = _rec.AC_CD9 ? _rec.AC_CD9 : "";
        this.txt_ACCD10 = _rec.AC_CD10 ? _rec.AC_CD10 : "";
        this.selectedLevel = _rec.AC_LEVEL ? _rec.AC_LEVEL : "";
        this.accountName = _rec.AC_NM ? _rec.AC_NM : "";
        this.shortedAcNM = _rec.AC_SNM ? _rec.AC_SNM : "";
        this.selectedCcy = _rec.CCY ? _rec.CCY : "";
        this.localACNM = _rec.AC_LNM ? _rec.AC_LNM : "";
        this.korACNM = _rec.AC_KNM ? _rec.AC_KNM : "";
        this.descEng = _rec.DESCRIPTION ? _rec.DESCRIPTION : "";
        this.selBalType = _rec.DRCR_TYPE ? _rec.DRCR_TYPE : "";
        this.selPostSum = _rec.LEAF_YN ? _rec.LEAF_YN : "";
        this.selPLType = _rec.PL_TYPE ? _rec.PL_TYPE : "";
        this.selBudgetType = _rec.BUDGET_TYPE ? _rec.BUDGET_TYPE : "";
        this.selAcType = _rec.AC_TYPE ? _rec.AC_TYPE : "";
        this.selAcGrp = _rec.AC_GRP ? _rec.AC_GRP : "";

        if (this.selPostSum === "Y") this.disabledItemAcc = false;
        else this.disabledItemAcc = true;

        this.selRptType = _rec.CARRY_YN ? _rec.CARRY_YN : "";
        this.localDesc = _rec.DESCRIPTION1 ? _rec.DESCRIPTION1 : "";
        this.korDesc = _rec.DESCRIPTION2 ? _rec.DESCRIPTION2 : "";
        this.chkCustomer = _rec.CUST_YN ? _rec.CUST_YN : "Y";
        this.chkCustBal = _rec.CUST_REMYN ? _rec.CUST_REMYN : "N";
        this.chkProfCost = _rec.PL_YN ? _rec.PL_YN : "N";
        this.chkBudget = _rec.BUDGET_YN ? _rec.BUDGET_YN : "N";
        this.chkBudgetCtrl = _rec.BGCON_YN ? _rec.BGCON_YN : "N";
        this.chkEmpCtrl = _rec.EMP_YN ? _rec.EMP_YN : "N";
        this.chkBankCtrl = _rec.BANK_YN ? _rec.BANK_YN : "N";
        this.chkOffBalSheetAcc = _rec.AC_TABLE_IO ? _rec.AC_TABLE_IO : "I";
        this.chkCardCtrl = _rec.COMCARD_YN ? _rec.COMCARD_YN : "N";
        this.currBal = _rec.CURENT_BALANCE;
        this.itemTypeDesc = _rec.REMARK ? _rec.REMARK : "";

        let _std_date = _rec.STD_DATE ? _rec.STD_DATE : "";

        if (_std_date.trim() != "") {
          let a = _std_date.substr(0, 4) + "-" + _std_date.substr(4, 2) + "-" + _std_date.substr(6, 2);

          this.date1 = a;
        } else {
          this.date1 = "";
        }

        let _end_date = _rec.END_DATE ? _rec.END_DATE : "";

        if (_end_date.trim() != "") {
          let a = _end_date.substr(0, 4) + "-" + _end_date.substr(4, 2) + "-" + _end_date.substr(6, 2);
          this.date2 = a;
        } else {
          this.date2 = "";
        }
      } else {
        this.upperAccCode = "";
        this.upperAccName = "";
        this.upperAccPK = "";
        this.chkActive = "Y";
        this.accountCode = "";
        this.txt_ACCD1 = "";
        this.txt_ACCD2 = "";
        this.txt_ACCD3 = "";
        this.txt_ACCD4 = "";
        this.txt_ACCD5 = "";
        this.txt_ACCD6 = "";
        this.txt_ACCD7 = "";
        this.txt_ACCD8 = "";
        this.txt_ACCD9 = "";
        this.txt_ACCD10 = "";
        this.accountName = "";
        this.shortedAcNM = "";
        this.selectedCcy = "";
        this.localACNM = "";
        this.korACNM = "";
        this.descEng = "";
        this.selBalType = "";
        this.selPostSum = "";
        this.selRptType = "";
        this.localDesc = "";
        this.korDesc = "";
        this.chkCustomer = "N";
        this.chkCustBal = "N";
        this.chkProfCost = "N";
        this.chkBudget = "N";
        this.chkBudgetCtrl = "N";
        this.chkEmpCtrl = "N";
        this.chkBankCtrl = "N";
        this.chkOffBalSheetAcc = "I";
        this.chkCardCtrl = "N";
        this.currBal = "0";
        this.itemTypeDesc = "";
        this.date1 = "";
        this.date2 = "";
        this.selectedLevel = "";
        this.selPLType = "";
        this.selBudgetType = "";
        this.selAcType = "";
        this.selAcGrp = "";
      }
    },
    //Save data
    async onSaveTab1() {
      let v_invalid = false;
      let v_count = 0;

      let l_accd = this.accountCode ? this.accountCode.trim().toUpperCase() : "";
      v_count++;
      if (l_accd == "") {
        this.showNotification("warning", this.$t("pls_input_account_code"), "");
        v_invalid = true;
      } else {
        v_count++;
        let l_ac_level = this.selectedLevel ? this.selectedLevel : "";
        if (l_ac_level == "") {
          this.showNotification("warning", this.$t("pls_input_level_of_account"), "");
          v_invalid = true;
        } else {
          let l_acnm = this.accountName ? this.accountName.trim() : "";
          v_count++;
          if (l_acnm == "") {
            this.showNotification("warning", this.$t("pls_input_account_name"), "");
            v_invalid = true;
          } else {
            let v_acsnm = this.shortedAcNM ? this.shortedAcNM.trim() : "";
            v_count++;

            if (v_acsnm == "") {
              this.showNotification("warning", this.$t("pls_input_short_account_name"), "");
              v_invalid = true;
            } else {
              let v_drcr_type = this.selBalType ? this.selBalType : "";
              v_count++;

              if (v_drcr_type == "") {
                this.showNotification("warning", this.$t("pls_input_balance_type_of_account"), "");
                v_invalid = true;
              }
            }
          }
        }
      }

      if (!v_invalid && v_count == 5) {
        this.isProcessing = true;

        let pa = [];

        let p_tac_abacctcode_pk = this.selectedAccCodeEntry.PK ? this.selectedAccCodeEntry.PK : "";
        let p_pac_cd = this.upperAccCode ? this.upperAccCode.trim() : "";
        let p_pac_nm = this.upperAccName ? this.upperAccName.trim() : "";

        let p_accd = this.accountCode ? this.accountCode.trim().toUpperCase() : "";

        let p_acnm = this.accountName ? this.accountName.trim() : "";
        let p_acsnm = this.shortedAcNM ? this.shortedAcNM.trim() : "";
        let p_aclnm = this.localACNM ? this.localACNM.trim() : "";
        let p_acknm = this.korACNM ? this.korACNM.trim() : "";
        let p_drcr_type = this.selBalType ? this.selBalType : "";
        let p_leaf_yn = this.selPostSum ? this.selPostSum : "";
        let p_carry_yn = this.selRptType ? this.selRptType : "";

        let p_cust_yn = this.chkCustomer === "Y" ? "Y" : "N";
        let p_cust_remyn = this.chkCustBal === "Y" ? "Y" : "N";
        let p_pl_yn = this.chkProfCost === "Y" ? "Y" : "N";
        let p_budget_yn = this.chkBudget === "Y" ? "Y" : "N";

        let p_bgcon_yn = this.chkBudgetCtrl === "Y" ? "Y" : "N";
        let p_ac_level = this.selectedLevel ? this.selectedLevel : "";
        let p_remark = this.itemTypeDesc ? this.itemTypeDesc : "";
        let p_bal = "0";

        let p_std_dt = this.date1 ? this.date1 : "";
        p_std_dt = p_std_dt.replace(/-/g, "");
        let p_end_dt = this.date2 ? this.date2 : "";
        p_end_dt = p_end_dt.replace(/-/g, "");

        let p_use_yn = this.chkActive;

        let p_pac_pk = this.upperAccPK ? this.upperAccPK : "";
        let p_level_temp = "";
        let p_com_pk = this.selectedCompany;

        let p_emp_ctl = this.chkEmpCtrl === "Y" ? "Y" : "N";
        let p_bank_ctl = this.chkBankCtrl === "Y" ? "Y" : "N";

        let p_ccy = this.selectedCcy ? (this.selectedCcy == "%" ? "ALL" : this.selectedCcy) : "";
        let p_accd1 = this.txt_ACCD1 ? this.txt_ACCD1.trim().toUpperCase() : "";
        let p_accd2 = this.txt_ACCD2 ? this.txt_ACCD2.trim().toUpperCase() : "";
        let p_accd3 = this.txt_ACCD3 ? this.txt_ACCD3.trim().toUpperCase() : "";
        let p_tac_abacctcode_ifrs_pk = "";
        let p_description = this.descEng ? this.descEng.trim() : "";
        //alert(p_description)
        let p_description1 = this.localDesc ? this.localDesc.trim() : "";
        //alert(p_description1)
        let p_description2 = this.korDesc ? this.korDesc.trim() : "";
        //alert(p_description2)
        let p_ac_cd4 = this.txt_ACCD4 ? this.txt_ACCD4.trim().toUpperCase() : "";
        let p_ac_cd5 = this.txt_ACCD5 ? this.txt_ACCD5.trim().toUpperCase() : "";
        let p_ac_cd6 = this.txt_ACCD6 ? this.txt_ACCD6.trim().toUpperCase() : "";
        let p_ac_cd7 = this.txt_ACCD7 ? this.txt_ACCD7.trim().toUpperCase() : "";
        let p_ac_cd8 = this.txt_ACCD8 ? this.txt_ACCD8.trim().toUpperCase() : "";
        let p_ac_cd9 = this.txt_ACCD9 ? this.txt_ACCD9.trim().toUpperCase() : "";
        let p_ac_cd10 = this.txt_ACCD10 ? this.txt_ACCD10.trim().toUpperCase() : "";
        let p_ac_cd11 = this.txt_ACCD11 ? this.txt_ACCD11.trim().toUpperCase() : "";
        let p_ac_table_io = this.chkOffBalSheetAcc === "O" ? "O" : "I";
        let p_comcard_yn = this.chkCardCtrl === "Y" ? "Y" : "N";

        if (this.selectedAccCodeEntry._rowstatus === "") {
          this.selectedAccCodeEntry._rowstatus = "u";
        }

        pa = [
          this.selectedAccCodeEntry._rowstatus,
          p_tac_abacctcode_pk,
          p_pac_cd,
          p_pac_nm,
          p_accd,
          p_acnm,
          p_acsnm,
          p_aclnm,
          p_acknm,
          p_drcr_type,
          p_leaf_yn,
          p_carry_yn,
          p_cust_yn,
          p_cust_remyn,
          p_pl_yn,
          p_budget_yn,
          p_bgcon_yn,
          p_ac_level,
          p_remark,
          p_bal,
          p_std_dt,
          p_end_dt,
          p_use_yn,
          p_pac_pk,
          p_level_temp,
          p_com_pk,
          p_emp_ctl,
          p_bank_ctl,
          p_ccy,
          p_accd1,
          p_accd2,
          p_accd3,
          p_tac_abacctcode_ifrs_pk,
          p_description,
          p_description1,
          p_description2,
          p_ac_cd4,
          p_ac_cd5,
          p_ac_cd6,
          p_ac_cd7,
          p_ac_cd8,
          p_ac_cd9,
          p_ac_cd10,
          p_ac_cd11,
          p_ac_table_io,
          p_comcard_yn,
          this.selPLType,
          this.selBudgetType,
          this.selAcType,
          this.selAcGrp,
        ];

        const dso = {
          type: "form",
          updpro: "ac_upd_6015010_acc_entry",
          para: pa,
        };
        const result = await this._dsoCall(dso, "update", true);

        if (result) {
          //console.log(result)
          const errNo = result[0].ERRCODE ? result[0].ERRCODE : "";
        }
      }
    },

    //**************************************************/

    onResetSearchTab2() {
      this.accCode2 = "";
      this.accName2 = "";
    },

    async getTreeViewList() {
      try {
        this.isRendering = true;
        let pa = [];
        let p_dateTime = this.date.split("-").join("");
        let p_ac_cd = this.accCode ? this.accCode : "";
        let p_com_pk = this.selectedCompany ? this.selectedCompany : "";
        pa = [p_com_pk, p_dateTime, p_ac_cd];

        let { data, success, message } = await this.$axios.$post("dso/callproc", {
          proc: "ac_sel_6015010_acctreeview",
          para: pa,
        });
        if (data) {
          //console.log(data)
          const dataList = data;
          let v_Root = dataList.findIndex((x) => x.P_PK === 0);
          if (v_Root > -1) {
            const filteredMenu = listToTree(dataList, {
              idKey: "PK",
              parentKey: "P_PK",
              childrenKey: "childMenu",
            });
            //console.log(filteredMenu)
            this.listTreeAcc = [...filteredMenu];
          } else {
            const treeViewJson = this.partListToTree(dataList);

            this.listTreeAcc = [...treeViewJson];
          }
        }
      } catch (e) {
        this.showNotification("danger", this.$t("error_occurs", "common"), e.message);
      } finally {
        this.isRendering = false;
      }
    },

    async getItemAccount() {
      const dso = {
        type: "list",
        selpro: "ac_sel_6015010_abacctitem",
        para: [this.accPK],
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.listItemAcc = result;
        for (var i = 0; i < this.listItemAcc.length; i++) {
          this.listItemAcc[i]._rowstatus = "";
        }
      } else {
        this.listItemAcc = [];
      }
    },

    async getListLevel() {
      const v_User = this.getUser;
      const result = await this._getCommonCode("EACAB052", "");
      // const dso = {
      //     type: "list",
      //     selpro: "sys_sel_syco001_common_code",
      //     para: ["1", , "", "EACAB052"]
      // };
      // const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.listLevel = result;
      } else {
        this.listLevel = [];
      }
    },

    async getListDrCrItemAcc() {
      const v_User = this.getUser;
      const result = await this._getCommonCode("ACAB0030", "");
      // const dso = {
      //     type: "list",
      //     selpro: "sys_sel_syco001_common_code",
      //     para: ["1", v_User.TCO_COMPANY_PK, "", "ACAB0030"]
      // };
      // const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.listDrCrItemAcc = result;
      } else {
        this.listDrCrItemAcc = [];
      }
    },

    async getListCcy() {
      const v_User = this.getUser;
      const result = await this._getCommonCode("ACAB0110", "");
      // const dso = {
      //     type: "list",
      //     selpro: "sys_sel_syco001_common_code",
      //     para: ["1", v_User.TCO_COMPANY_PK, "", "ACAB0110"]
      // };
      // const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.listCcy = [];
        let _empty = {
          CODE: "%",
          NAME: "ALL",
        };
        this.listCcy.push(_empty);

        for (var i = 0; i < result.length; i++) {
          let a = {
            CODE: result[i].CODE,
            NAME: result[i].NAME,
          };
          this.listCcy.push(a);
        }
      } else {
        this.listCcy = [];
      }
    },

    async getCompanyList() {
      const v_User = this.getUser;
      const dso = {
        type: "list",
        selpro: "sys_sel_list_company",
        para: [v_User.PK],
      };
      const result = await this._dsoCall(dso, "select", false);
      // console.log(result)
      if (result) {
        this.companyList = result;
        this.selectedCompany = this.companyList[0].PK;
      } else {
        this.companyList = [];
        this.selectedCompany = "";
      }
      const commoncode = await this._getCommonCode3(["ACAB0160"]);
      this.cboPLType = commoncode[0];
      if (this.cboPLType.length > 0) {
        this.selPLType = this.cboPLType[0].CODE;
      }
    },

    async getBookCcy() {
      const v_User = this.getUser;
      const dso = {
        type: "list",
        selpro: "sys_sel_common_code",
        para: ["", "ACBG0040"],
      };
      const result = await this._dsoCall(dso, "select", false);
      const v_Item = result.find((x) => x.DEF_YN === "Y");
      this.bookCcy = v_Item ? v_Item.CODE : "";
    },

    async getAccountCodeByPK() {
      const dso = {
        type: "list",
        selpro: "ac_sel_6015010_acc_entry",
        para: [this.accPK],
      };
      const result = await this._dsoCall(dso, "select", false);

      if (result) {
        this.selectedAcCDTab1 = {
          ...result[0],
        };
        this.selectedAccCodeEntry = result[0];
        this.selectedAccCodeEntry._rowstatus = "";

        this.fillDataAccDetails(this.selectedAccCodeEntry);

        this.getItemAccount();
      } else {
        this.selectedAccCodeEntry = [];
        this.fillDataAccDetails([]);
        this.listItemAcc = [];
      }
    },
  },
};
</script>
