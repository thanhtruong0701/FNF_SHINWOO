<template>
  <div>
    <GwGridLayout flat dense colsPerRow="1" containerHeight="auto" containerClass="py-1" @callBackHeight="parentHeight = $event" eager>
      <!-- left -->
      <GwGridLayout :colspan="leftCols" v-show="showLeft" dense colsPerRow="1" containerHeight="auto" @callBackHeight="childrenHeight = $event" eager>
        <BaseSelect colspan="12" :label="$t('company')" v-model="selectedSearchCompany" :lstData="companyList" item-text="TEXT" item-value="PK" />
        <BaseSelect colspan="12" :label="$t('type')" v-model="selectedSearchType" :lstData="typeList" item-text="NAME" item-value="CODE" />
        <BaseGridView
          colspan="12"
          ref="grdLeft"
          overflowDiv="overlay"
          :header="leftHeader"
          sel_procedure="AC_SEL_6045015_MASTER_LEFT"
          :filter_paras="[this.selectedSearchCompany, this.selectedSearchType]"
          :is_allow_paste="false"
          :max_height="limitHeight"
          @cellClickData="onRowClickLeft"/>      
      </GwGridLayout>
      <!-- center -->
      <GwGridLayout :colspan="centerCols" dense colsPerRow="1" containerHeight="auto" @callBackHeight="childrenHeight = $event">
        <!-- row 1 -->
        <v-btn colspan="1" icon tile :color="currentTheme" :disabled="isProcessing" @click="toggleLeft">
          <v-icon v-if="!showLeft">mdi-skip-next</v-icon>
          <v-icon v-if="showLeft">mdi-skip-previous</v-icon>
        </v-btn>
        <BaseDatePicker colspan="1" v-model="dtYearFrmCopy" :label="$t('copy_year_fr')" year></BaseDatePicker>
        <BaseDatePicker colspan="1" v-model="dtYearToCopy" :label="$t('copy_year_to')" year></BaseDatePicker>
        <GwFlexBox colspan="1">
          <BaseButton colspan="1" icon_type="copy" :btn_text="$t('copy')" @onclick="onCopy" :disabled="isProcessing" />
        </GwFlexBox>
        <div colspan="2"></div>
        <GwFlexBox colspan="5">
          <BaseButton icon_type="add_new" :btn_text="$t('addmaster')" :disabled="isProcessing" @onclick="onAddNew" />
          <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onSave" />
          <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDelete" />
          <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onReport" />
        </GwFlexBox>
        <GwFlexBox colspan="1">
          <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="toggleright">
            <v-icon v-if="showright">mdi-skip-next</v-icon>
            <v-icon v-if="!showright">mdi-skip-previous</v-icon>
          </v-btn>
        </GwFlexBox>
        <!-- row 2 master -->
        <BaseSelect colspan="3" :label="$t('company')" v-model="mstData.TCO_COMPANY_PK" :lstData="companyList" item-text="TEXT" item-value="PK" mandatory />
        <BaseSelect colspan="3" :label="$t('type')" v-model="mstData.FORM_TYPE" :lstData="typeList" item-text="NAME" item-value="CODE" mandatory />
        <BaseDatePicker colspan="1" v-model="mstData.FROM_YEAR" :label="$t('from')" year default mandatory></BaseDatePicker>
        <BaseDatePicker colspan="1" v-model="mstData.TO_YEAR" :label="$t('to')" year default mandatory></BaseDatePicker>
        <BaseInput colspan="4" :label="$t('description')" v-model="mstData.DESCRIPTION" />
        <!-- row 3 detail -->
        <BaseInput colspan="3" :label="$t('search_text')" v-model="txtAccountCode" @keyPressEnter="searchDetail" />
        <BaseCheckbox colspan="1" :label="$t('select_mode')" true-value="Y" false-value="N" v-model="checkAllYn" />
        <div colspan="4"></div>
        <GwFlexBox colspan="4">
          <BaseButton icon_type="add_new" :btn_text="$t('adddetail')" :disabled="isProcessing" @onclick="onAddNewDetail" />
          <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onSaveDetail" />
          <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDeleteDetail" />
        </GwFlexBox>
        <!-- row 4 grid detail -->
        <BaseGridView
          colspan="12"
          ref="grdDetail"
          overflowDiv="overlay"
          :header="detailHeader"
          @is_process="isProcessing = $event"
          sel_procedure="AC_SEL_6045015_DETAIL"
          upd_procedure="AC_UPD_6045015_DETAIL"
          :select_mode="selectMode"
          :editable="true"
          :update_paras="[
            'PK',
            'TAC_KAFINANCEFORM_MST_PK',
            'GRP_ACCD',
            'PRN_SEQ',
            'CODE',
            'HEADER',
            'TAC_ABACCTCODE_PK',
            'PRN_ACNM',
            'PRN_LACNM',
            'PRN_KACNM',
            'PRN_CHK',
            'PRN_LR',
            'FONT_STYPE',
            'REM_CHK',
            'PRN_COLOR',
            'PRN_LEVEL',
            'FORMULAR',
            'FORMULAR2',
            'FORMULAR_ACC',
            'FORMULAR_ACC2',
            'FORM_TYPE',
            'TCO_COMPANY_PK',
            'CATEGORY',
            'PARA1',
            'PARA2',
          ]"
          :onRowPrepared="onRowPrepared"
          :filter_paras="[this.mstData.PK, this.txtAccountCode]"
          :is_allow_paste="false"
          :max_height="limitHeight - 53"
          @cellDblClick="onCellDblClickDetail"
          @cellClick="onRowClickDetail"
          @row-updated="onChangGrid"
          @callSaveResult="onCallSaveResult"
        />
      </GwGridLayout>
      <!-- right -->
      <GwGridLayout v-show="showright" :colspan="rightCols" dense colsPerRow="1" containerHeight="auto" @callBackHeight="childrenHeight = $event" eager>
        <!-- row 1 -->
        <div colspan="12" class="d-flex justify-end">
          <BaseButton
            icon_type="add_new"
            :btn_text="$t('addnew')"
            :disabled="(this.l_tac_kafinanceform_pk == undefined && this.l_tac_kafinanceform_pk == null) || isProcessing"
            @onclick="onAddNewDetail1"
          />
          <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="(this.l_tac_kafinanceform_pk == undefined && this.l_tac_kafinanceform_pk == null) || isProcessing" @onclick="onSaveDetail1" />
          <BaseButton
            icon_type="delete"
            :btn_text="$t('delete')"
            :disabled="(this.l_tac_kafinanceform_pk == undefined && this.l_tac_kafinanceform_pk == null) || isProcessing"
            @onclick="onDeleteDetail1"
          />
        </div>
        <!-- row 2 -->
        <DataGridView
          colspan="12"
          overflowDiv="overlay"
          v-show="this.l_prn_lr == '' || this.l_prn_lr != 'C'"
          ref="grdDetail1"
          :header="detail1Header"
          sel_procedure="ac_sel_6045015_detail1"
          upd_procedure="ac_upd_6045015_detail1"
          select_mode="Multiple"
          :filter_paras="[this.l_tac_kafinanceform_pk, this.l_prn_lr]"
          :update_paras="['PK', 'TAC_KAFINANCEFORM_PK', 'TAC_KAFINANCEFORM_SUM_PK', 'OPERATOR_', 'AC_CD', 'TAC_ABACCTCODE_PK', 'BALANCE']"
          :is_allow_paste="false"
          :max_height="limitHeight / 2"
          @cellDblClick="onRowDblClickDetail1"
          @cellClick="onRowClickDetail1"
        />
        <DataGridView
          colspan="12"
          overflowDiv="overlay"
          v-show="this.l_prn_lr == 'C'"
          ref="grdDetail1_01"
          :header="detail1Header_01"
          sel_procedure="ac_sel_6045015_detail1_01"
          upd_procedure="ac_upd_6045015_detail1_01"
          select_mode="Multiple"
          :filter_paras="[this.l_company_pk, this.l_tac_kafinanceform_pk]"
          :update_paras="['PK', 'CODE', 'PRN_SEQ', 'TAC_KAFINANCEFORM_PK', 'TAC_ABACCTCODE_PK_DR', 'TAC_ABACCTCODE_PK_CR', 'FORM_TYPE']"
          :is_allow_paste="false"
          :max_height="limitHeight / 2"
          @cellDblClick="onRowDblClickDetail1"
          @cellClick="onRowClickDetail1"
        />
        <!-- row 3 -->
        <div colspan="12" class="d-flex justify-end">
          <BaseButton
            icon_type="add_new"
            :btn_text="$t('addnew')"
            :disabled="(this.l_tac_kafinanceform_pk == undefined && this.l_tac_kafinanceform_pk == null) || isProcessing"
            @onclick="onAddNewDetail2"
          />
          <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="(this.l_tac_kafinanceform_pk == undefined && this.l_tac_kafinanceform_pk == null) || isProcessing" @onclick="onSaveDetail2" />
          <BaseButton
            icon_type="delete"
            :btn_text="$t('delete')"
            :disabled="(this.l_tac_kafinanceform_pk == undefined && this.l_tac_kafinanceform_pk == null) || isProcessing"
            @onclick="onDeleteDetail2"
          />
        </div>
        <!-- row 4 -->
        <DataGridView
          colspan="12"
          overflowDiv="overlay"
          ref="grdDetail2"
          :header="detail2Header"
          sel_procedure="ac_sel_6045015_detail2"
          upd_procedure="ac_upd_6045015_detail2"
          select_mode="Multiple"
          :filter_paras="[this.l_tac_kafinanceform_pk]"
          :update_paras="['PK', 'OPERATOR_', 'AC_CD', 'BALANCE', 'TAC_KAFINANCEFORM_PK', 'TAC_KAFINANCEFORM_SUM_PK']"
          :is_allow_paste="false"
          :max_height="limitHeight / 2 - 5"
          @cellDblClick="onRowDblClickDetail2"
          @cellClick="onRowClickDetail2"
        />
      </GwGridLayout>
    </GwGridLayout>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <account-dialog-6045015 ref="accountDialog_6045015" :multiSelectMode="multiSelectMode" @returnAccountInfo="mappingAccount_6045015"></account-dialog-6045015>
    <account-dialog ref="account2Dialog" :multiSelectMode="false" @returnAccountInfo="mappingAccount2"></account-dialog>
    <account-dialog ref="accountDialog" :multiSelectMode="multiSelectMode" @returnAccountInfo="mappingAccount"></account-dialog>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="confirmDeleteMaster"></confirm-dialog>
    <confirm-dialog ref="CopyDialog" @onConfirm="onCopyDso"></confirm-dialog>
    <dynamic-dialog
      ref="formularDialog"
      :multiSelectMode="multiSelectMode"
      :companyPK="mstData.TCO_COMPANY_PK"
      :header="dynamicHeader"
      :autoSearch="autoSearch"
      :codeLabel="codeLabel"
      :nameLabel="nameLabel"
      :dialogTitle="$t('dialogtitle')"
      procedure="ac_sel_6045015_formular"
      :moreParas="moreParas"
      @returnData="cbFormularDialog"
    ></dynamic-dialog>
  </div>
</template>

<script>
import AlertDialog from "@/components/dialog/AlertDialog";
import ACCDialog from "@/components/dialog/AccountDialog_6045015";
export default {
  layout: "default",
  middleware: "user",
  components: {
    DataGridView: () => import("@/components/control/DataGridView"),
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    accountDialog: () => import("@/components/dialog/AccountDialog"),
    // AccountDialog2: () => import("@/components/dialog/AccountDialog_6045015"),
    dateControl: () => import("@/components/control/DateControl"),
    "account-dialog-6045015": ACCDialog,
    AlertDialog,
  },
  data: () => ({
    blnClickDetail1: false,
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "formular_dialog",
    moreParas: [],
    operatorList: [],
    autoSearch: false,
    multiSelectMode: false,
    selectedDetailDatas: [],
    selectedDetail1Datas: [],
    selectedDetail2Datas: [],
    groupList: [],
    fontStyleList: [],
    leftRightList: [],
    levelList: [],
    colorList: [],
    txtAccountCode: "",
    txtAccountName: "",
    mstData: {},
    selectedSearchCompany: "",
    gridLeftList: [],
    gridDetailList: [],
    gridDetail1List: [],
    gridDetail2List: [],
    typeList: [],
    selectedSearchType: "",
    companyList: [],
    selectedRow: null,
    balanceTypeList: [],
    leftCols: 2,
    showLeft: true,
    centerCols: 10,
    rightCols: 3,
    showright: false,
    l_tac_kafinanceform_pk: null,
    l_prn_lr: "",
    l_headerDteail: "",
    l_company_pk: "",
    dtYearFrmCopy: "",
    dtYearToCopy: "",
    cellDblClickGrdDetail: {},
    _actionClick: "",
    selectMode: "Single",
    checkAllYn: "N",
    cboCategory: [],
    styleId: "styleFrm6045015",
  }),
  watch: {
    txtAccountCode() {},
    selectedSearchCompany() {
      this.onSearchLeft();
    },
    selectedSearchType(val) {
      this.onSearchLeft();
    },
    checkAllYn: function (val) {
      if (val == "Y") {
        this.selectMode = "Multiple";
      } else {
        this.selectMode = "Single";
      }
    },
    "mstData.TCO_COMPANY_PK"(val) {
      this.getCommCode(val);
    },
  },
  computed: {
    dynamicHeader() {
      let header = [
        {
          dataField: "PRN_SEQ",
          caption: this.$t("code"),
          width: 100,
        },
        {
          dataField: "PRN_ACNM",
          caption: this.$t("account_name"),
        },
        {
          dataField: "PRN_LACNM",
          caption: this.$t("account_name_local"),
        },
        {
          dataField: "PRN_KACNM",
          caption: this.$t("account_name_foreign"),
        },
      ];
      return header;
    },
    leftHeader() {
      let header = [
        {
          dataField: "FORM_TYPE",
          caption: this.$t("form_type"),
          width: 150,
        },
        {
          dataField: "FROM_YEAR",
          caption: this.$t("from"),
          width: 80,
        },
        {
          dataField: "TO_YEAR",
          caption: this.$t("to"),
          width: 80,
        },
      ];
      return header;
    },
    detailHeader() {
      const seft = this;
      let header = [
        {
          dataField: "GRP_ACCD",
          caption: this.$t("group"),
          width: 80,
          fixed: true,
          lookup: {
            displayExpr: "NAME",
            valueExpr: "CODE",
            dataSource: this.groupList,
          },
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "PRN_SEQ",
          caption: this.$t("print_seq"),
          width: 80,
          fixed: true,
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "CODE",
          caption: this.$t("code"),
          width: 80,
          fixed: true,
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "HEADER",
          caption: this.$t("header"),
          width: 80,
          fixed: true,
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "AC_CD",
          caption: this.$t("account_code"),
          width: 80,
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "PRN_ACNM",
          caption: this.$t("account_name"),
          width: 200,
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "PRN_LACNM",
          caption: this.$t("account_name_local"),
          width: 200,
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "PRN_KACNM",
          caption: this.$t("account_name_foreign"),
          width: 200,
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "PRN_CHK",
          caption: this.$t("print"),
          cellTemplate: "checkbox",
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "PRN_LR",
          caption: this.$t("left_right"),
          width: 200,
          lookup: {
            displayExpr: "NAME",
            valueExpr: "CODE",
            dataSource: this.leftRightList,
          },
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "FONT_STYPE",
          caption: this.$t("font_style"),
          width: 100,
          lookup: {
            displayExpr: "NAME",
            valueExpr: "CODE",
            dataSource: this.fontStyleList,
          },
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "REM_CHK",
          caption: this.$t("rem"),
          cellTemplate: "checkbox",
          allowEditing: true,
        },
        {
          dataField: "PRN_COLOR",
          caption: this.$t("color"),
          width: 100,
          lookup: {
            displayExpr: "NAME",
            valueExpr: "CODE",
            dataSource: this.colorList,
          },
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "PRN_LEVEL",
          caption: this.$t("level"),
          width: 100,
          lookup: {
            displayExpr: "NAME",
            valueExpr: "CODE",
            dataSource: this.levelList,
          },
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "FORMULAR",
          caption: this.$t("formular1"),
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "FORMULAR2",
          caption: this.$t("formular2"),
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "FORMULAR_ACC",
          caption: this.$t("formular3"),
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "FORMULAR_ACC2",
          caption: this.$t("formular4"),
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
        {
          dataField: "CATEGORY",
          caption: this.$t("category"),
          lookup: {
            displayExpr: "CODE_NM",
            valueExpr: "CODE",
            dataSource: seft.cboCategory,
          },
          width: 200,
          setCellValue(newData, value, currentRowData) {
            let lcboCategory = seft.cboCategory.filter((z) => z.CODE == value)[0];
            // console.log('[vng-154/dvg] > file: 6045015.vue:427 > setCellValue > lcboCategory:', lcboCategory);
            newData.CATEGORY = value;
            newData.PRN_ACNM = lcboCategory.NAME;
            newData.PRN_LACNM = lcboCategory.FNAME;
            newData.PRN_KACNM = lcboCategory.FNAME;
          },
          allowEditing: true,
          cellsrenderer: this.cellsrenderer,
        },
      ];
      return header;
    },
    // detail1Header() {
    //   let header;
    //   this.l_headerDteail = this.selectedDetailDatas.data.PRN_LR;
    //   if (this.selectedDetailDatas.length == 0) {
    //     header = [
    //       {
    //         dataField: "OPERATOR_",
    //         caption: this.$t("operator"),
    //         width: 50,
    //         lookup: {
    //           displayExpr: "NAME",
    //           valueExpr: "CODE",
    //           dataSource: this.operatorList,
    //         },
    //       },
    //       {
    //         dataField: "AC_CD",
    //         caption: this.$t("account_code"),
    //         width: 50,
    //       },
    //       {
    //         dataField: "AC_NM",
    //         caption: this.$t("account_name"),
    //         width: 300,
    //       },
    //       {
    //         dataField: "BALANCE",
    //         caption: this.$t("balance"),
    //         lookup: {
    //           displayExpr: "NAME",
    //           valueExpr: "CODE",
    //           dataSource: this.balanceTypeList,
    //         },
    //       },
    //     ];
    //   } else if (this.selectedDetailDatas.data.PRN_LR !== "C") {
    //     header = [
    //       {
    //         dataField: "OPERATOR_",
    //         caption: this.$t("operator"),
    //         width: 50,
    //         lookup: {
    //           displayExpr: "NAME",
    //           valueExpr: "CODE",
    //           dataSource: this.operatorList,
    //         },
    //       },
    //       {
    //         dataField: "AC_CD",
    //         caption: this.$t("account_code"),
    //         width: 70,
    //       },
    //       {
    //         dataField: "AC_NM",
    //         caption: this.$t("account_name"),
    //         width: 300,
    //       },
    //       {
    //         dataField: "BALANCE",
    //         caption: this.$t("balance"),
    //         lookup: {
    //           displayExpr: "NAME",
    //           valueExpr: "CODE",
    //           dataSource: this.balanceTypeList,
    //         },
    //       },
    //     ];
    //   } else if (this.selectedDetailDatas.data.PRN_LR == "C") {
    //     header = [
    //       {
    //         dataField: "CODE",
    //         caption: this.$t("code"),
    //         width: 50,
    //       },
    //       {
    //         dataField: "PRN_SEQ",
    //         caption: this.$t("no"),
    //         width: 50,allowediting:"false",
    //       },
    //       {
    //         dataField: "AC_CD_DR",
    //         caption: this.$t("code_debit"),
    //         width: 70,
    //         allowediting:false,
    //       },
    //       {
    //         dataField: "AC_NM_DR",
    //         caption: this.$t("name_debit"),
    //         width: 200,allowediting:false,
    //       },
    //       {
    //         dataField: "AC_CD_CR",
    //         caption: this.$t("code_credit"),
    //         width: 70,allowediting:false,
    //       },
    //       {
    //         dataField: "AC_NM_CR",
    //         caption: this.$t("name_credit"),
    //         width: 200,allowediting:false,
    //       },
    //     ];
    //   }

    //   return header;
    // },
    detail1Header() {
      let header;
      if (this.selectedDetailDatas.length == 0) {
        header = [
          {
            dataField: "OPERATOR_",
            caption: this.$t("operator"),
            width: 50,
            lookup: {
              displayExpr: "NAME",
              valueExpr: "CODE",
              dataSource: this.operatorList,
            },
            allowEditing: true,
          },
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            width: 50,
            allowEditing: true,
          },
          {
            dataField: "AC_NM",
            caption: this.$t("account_name"),
            width: 300,
            allowEditing: true,
          },
          {
            dataField: "BALANCE",
            caption: this.$t("balance"),
            lookup: {
              displayExpr: "NAME",
              valueExpr: "CODE",
              dataSource: this.balanceTypeList,
            },
            allowEditing: true,
          },
        ];
      } else if (this.selectedDetailDatas.data.PRN_LR !== "C") {
        header = [
          {
            dataField: "OPERATOR_",
            caption: this.$t("operator"),
            width: 50,
            lookup: {
              displayExpr: "NAME",
              valueExpr: "CODE",
              dataSource: this.operatorList,
            },
            allowEditing: true,
          },
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            width: 70,
            allowEditing: true,
          },
          {
            dataField: "AC_NM",
            caption: this.$t("account_name"),
            width: 300,
            allowEditing: true,
          },
          {
            dataField: "BALANCE",
            caption: this.$t("balance"),
            lookup: {
              displayExpr: "NAME",
              valueExpr: "CODE",
              dataSource: this.balanceTypeList,
            },
            allowEditing: true,
          },
        ];
      }
      return header;
    },
    detail1Header_01() {
      let header;
      header = [
        {
          dataField: "CODE",
          caption: this.$t("code"),
          width: 50,
          allowEditing: true,
        },
        {
          dataField: "PRN_SEQ",
          caption: this.$t("no"),
          width: 50,
          allowediting: false,
        },
        {
          dataField: "AC_CD_DR",
          caption: this.$t("code_debit"),
          width: 70,
          allowediting: false,
        },
        {
          dataField: "AC_NM_DR",
          caption: this.$t("name_debit"),
          width: 200,
          allowediting: false,
        },
        {
          dataField: "AC_CD_CR",
          caption: this.$t("code_credit"),
          width: 70,
          allowediting: false,
        },
        {
          dataField: "AC_NM_CR",
          caption: this.$t("name_credit"),
          width: 200,
          allowediting: false,
        },
      ];

      return header;
    },
    detail2Header() {
      let header = [
        {
          dataField: "OPERATOR_",
          caption: this.$t("operator"),
          width: 50,
          lookup: {
            displayExpr: "NAME",
            valueExpr: "CODE",
            dataSource: this.operatorList,
          },
          allowEditing: true,
        },
        {
          dataField: "AC_CD",
          caption: this.$t("account_code"),
          width: 100,
          allowEditing: true,
        },
        {
          dataField: "PRN_ACNM",
          caption: this.$t("account_name"),
          width: 300,
          allowEditing: true,
        },
        {
          dataField: "BALANCE",
          caption: this.$t("balance"),
          lookup: {
            displayExpr: "NAME",
            valueExpr: "CODE",
            dataSource: this.balanceTypeList,
          },
          allowEditing: true,
        },
      ];
      return header;
    },
    user: function () {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this._calculateHeight(this.formContainerHeight, 83);
    },
  },
  async created() {
    this.initMasterData();
    this.selectedSearchCompany = this.user.TCO_COMPANY_PK;
    this.companyList = await this._getCompany(this.user.TCO_COMPANY_PK);
  },
  methods: {
    async getCommCode(p_company_pk) {
      const commoncode1 = await this._getCommonCode2(["ACBG0020"], p_company_pk);

      const commoncode = await this._getCommonCode2(["ACBG0020", "ACAB0250", "ACAB0270", "ACBG0030", "ACAB0020", "ACAB0240", "EACBK032", "EACBK042", "ACAB0160"], p_company_pk);
      this.typeList = commoncode1[0];
      //this.selectedSearchType = this.typeList[0].CODE;
      this.mstData.FORM_TYPE = this.typeList[0].CODE;
      this.groupList = commoncode[1];
      this.fontStyleList = commoncode[2];
      this.leftRightList = commoncode[3];
      this.levelList = commoncode[4];
      this.colorList = commoncode[5];
      this.operatorList = commoncode[6];
      this.balanceTypeList = commoncode[7];
      this.cboCategory = commoncode[8];
      this.cboCategory.unshift({
        CODE: "",
        NAME: "",
      });
    },
    onRowPrepared(rowidx) {
      let _innerhtml = "grdDetailNormal";
      if (rowidx) {
        let _rowdataGrid = this.$refs.grdDetail.getDataSource()[rowidx];
        if (_rowdataGrid) {
          // let _bgColor = _rowdataGrid.PRN_COLOR_EXCEL.substr(2, 8);
          // let _classNM = `grdDetail${_bgColor}`

          if (_rowdataGrid.FONT_STYPE == "B") {
            _innerhtml = `grdDetailBold `;
          } else if (_rowdataGrid.FONT_STYPE == "I") {
            _innerhtml = `grdDetailItalic `;
          }
        }
      }
      return _innerhtml;
    },
    onCellDblClickDetail(rdata, column, columnindex, rowindex, value, rowType, e) {
      this.selectedRow = rdata;
      //console.log('[vng-154/dvg] > file: 6045015.vue:778 > onCellDblClickDetail > rdata:', rdata);
      if (rdata.column.datafield == "AC_CD" && rdata.data.GRP_ACCD == "01") {
        if (this.selectedRow.data._rowstatus == "i") {
          this.multiSelectMode = true;
        } else {
          this.multiSelectMode = false;
        }
        this.openAccountDialog();
      }
    },
    onRowDblClickDetail1(row) {
      this.cellDblClickGrdDetail = row;
      if (this.selectedDetailDatas.data.PRN_LR == "C" && row.column.dataField == "AC_CD_CR") {
        this.$refs.account2Dialog.dialogIsShow = true;
      }
    },
    onRowDblClickDetail2(row) {
      //console.log(row);
    },
    cbFormularDialog(item) {
      if (this.blnClickDetail1) {
        if (!this.$refs.formularDialog.multiSelectMode) {
          let userIdx = this.$refs.grdDetail1.getDataSource().findIndex((d) => d["PK"] == this.selectedDetail1Datas.PK);
          // console.log(this.$refs.grdDetail1.getDataSource());
          // console.log(userIdx)
          if (userIdx > -1) {
            this.$refs.grdDetail1.setCellValue("AC_CD", item.PRN_SEQ, this.selectedDetail1Datas.PK);
            this.$refs.grdDetail1.setCellValue("AC_NM", item.PRN_ACNM, this.selectedDetail1Datas.PK);
            this.$refs.grdDetail1.setCellValue("TAC_KAFINANCEFORM_SUM_PK", item.PK, this.selectedDetail1Datas.PK);
          }
        } else {
          item.forEach((e) => {
            this.$refs.grdDetail1.addRowStruct({
              PK: this._uniqueID(),
              OPERATOR_: "+",
              AC_CD: e.PRN_SEQ,
              AC_NM: e.PRN_ACNM,
              TAC_ABACCTCODE_PK: "",
              TAC_KAFINANCEFORM_PK: this.l_tac_kafinanceform_pk,
              TAC_KAFINANCEFORM_SUM_PK: e.PK,
              BALANCE: "",
            });
          });
        }
      } else {
        if (!this.$refs.formularDialog.multiSelectMode) {
          let userIdx = this.$refs.grdDetail2.getDataSource().findIndex((d) => d["PK"] == this.selectedDetail2Datas.PK);
          if (userIdx > -1) {
            this.$refs.grdDetail2.setCellValue("AC_CD", item.PRN_SEQ, this.selectedDetail2Datas.PK);
            this.$refs.grdDetail2.setCellValue("PRN_ACNM", item.PRN_ACNM, this.selectedDetail2Datas.PK);
            this.$refs.grdDetail2.setCellValue("TAC_KAFINANCEFORM_SUM_PK", item.PK, this.selectedDetail2Datas.PK);
          }
        } else {
          item.forEach((e) => {
            this.$refs.grdDetail2.addRowStruct({
              PK: this._uniqueID(),
              OPERATOR_: "+",
              AC_CD: e.PRN_SEQ,
              PRN_ACNM: e.PRN_ACNM,
              TAC_ABACCTCODE_PK: "",
              TAC_KAFINANCEFORM_PK: this.l_tac_kafinanceform_pk,
              TAC_KAFINANCEFORM_SUM_PK: e.PK,
              BALANCE: "",
            });
          });
        }
      }
    },
    mappingAccount_6045015(item) {
      if (this.selectedDetailDatas.data.PRN_LR !== "C") {
        if (!this.$refs.accountDialog_6045015.multiSelectMode) {
          let userIdx = this.$refs.grdDetail1.getDataSource().findIndex((d) => d["PK"] == this.selectedDetail1Datas.PK);
          if (userIdx > -1) {
            this.$refs.grdDetail1.setCellValue("AC_CD", item.AC_CD, this.selectedDetail1Datas.PK);
            this.$refs.grdDetail1.setCellValue("AC_NM", item.AC_NM, this.selectedDetail1Datas.PK);
            this.$refs.grdDetail1.setCellValue("TAC_ABACCTCODE_PK", item.PK, this.selectedDetail1Datas.PK);
          }
        } else {
          item.forEach((e) => {
            this.$refs.grdDetail1.addRowStruct({
              PK: this._uniqueID(),
              OPERATOR_: "+",
              AC_CD: e.AC_CD,
              AC_NM: e.AC_NM,
              TAC_ABACCTCODE_PK: e.PK,
              TAC_KAFINANCEFORM_PK: this.l_tac_kafinanceform_pk,
              TAC_KAFINANCEFORM_SUM_PK: "",
              BALANCE: "",
            });
          });
        }
      }
      if (this.selectedDetailDatas.data.PRN_LR == "C") {
        if (!this.$refs.accountDialog_6045015.multiSelectMode) {
          let userIdx = this.$refs.grdDetail1_01.getDataSource().findIndex((d) => d["PK"] == this.selectedDetail1Datas.PK);
          if (userIdx > -1) {
            this.$refs.grdDetail1_01.setCellValue("AC_CD_DR", item.AC_CD, this.selectedDetail1Datas.PK);
            this.$refs.grdDetail1_01.setCellValue("AC_NM_DR", item.AC_NM, this.selectedDetail1Datas.PK);
            this.$refs.grdDetail1_01.setCellValue("TAC_ABACCTCODE_PK_DR", item.PK, this.selectedDetail1Datas.PK);
            this.$refs.grdDetail1_01.setCellValue("PRN_SEQ", this.$refs.grdDetail1_01.getDataSource().length + 1, this.selectedDetail1Datas.PK);
          }
        } else {
          item.forEach((e) => {
            //console.log(this.l_tac_kafinanceform_pk);
            this.$refs.grdDetail1_01.addRowStruct({
              PK: this._uniqueID(),
              AC_CD_DR: e.AC_CD,
              AC_NM_DR: e.AC_NM,
              TAC_ABACCTCODE_PK_DR: e.PK,
              CODE: "",
              PRN_SEQ: this.$refs.grdDetail1_01.getDataSource().length + 1,
              TAC_ABACCTCODE_PK_CR: "",
              AC_CD_CR: "",
              AC_NM_CR: "",
              TAC_KAFINANCEFORM_PK: this.l_tac_kafinanceform_pk,
              FORM_TYPE: "",
            });
          });
        }
      }
    },
    mappingAccount2(item) {
      //console.log(item)
      // alert(this.cellDblClickGrdDetail.data.PK + " - " + item.PK + "-" + this.cellDblClickGrdDetail.data.TAC_ABACCTCODE_PK_CR);
      //alert(this.selectedDetailDatas.data.PRN_LR);
      if (this.selectedDetailDatas.data.PRN_LR == "C") {
        this.$refs.grdDetail1_01.setCellValue("AC_CD_CR", item.AC_CD, this.cellDblClickGrdDetail.data.PK);
        this.$refs.grdDetail1_01.setCellValue("AC_NM_CR", item.AC_NM, this.cellDblClickGrdDetail.data.PK);
        this.$refs.grdDetail1_01.setCellValue("TAC_ABACCTCODE_PK_CR", item.PK, this.cellDblClickGrdDetail.data.PK);
      }
    },
    mappingAccount2_old(item) {
      //console.log(item)
      if (this.selectedDetailDatas.data.PRN_LR == "C") {
        if (!this.$refs.account2Dialog.multiSelectMode) {
          let userIdx = this.$refs.grdDetail1.getDataSource().findIndex((d) => d["PK"] == this.selectedDetail1Datas.PK);
          console.log(this.$refs.grdDetail1.getDataSource());
          console.log(userIdx);
          if (userIdx > -1) {
            this.$refs.grdDetail1.setCellValue("AC_CD_CR", item.AC_CD, this.selectedDetail1Datas.PK);
            this.$refs.grdDetail1.setCellValue("AC_NM_CR", item.AC_NM, this.selectedDetail1Datas.PK);
            this.$refs.grdDetail1.setCellValue("TAC_ABACCTCODE_PK_CR", item.PK, this.selectedDetail1Datas.PK);
          }
        }
      }
    },
    onAddNewDetail1() {
      if (!this.mstData.PK) {
        return this.showNotification("warning", this.$t("please_select_save_master_firstly"), "", 3000);
      }
      this.blnClickDetail1 = true;
      this.multiSelectMode = true;
      if (this.selectedDetailDatas.data.PRN_LR !== "F") {
        this.$refs.accountDialog_6045015.dialogIsShow = true;
      } else {
        this.moreParas = [this.mstData.PK];
        this.$refs.formularDialog.dialogIsShow = true;
      }
    },
    onAddNewDetail2() {
      if (!this.mstData.PK) {
        return this.showNotification("warning", this.$t("please_select_save_master_firstly"), "", 3000);
      }
      this.blnClickDetail1 = false;
      this.multiSelectMode = true;
      this.moreParas = [this.mstData.PK];
      this.$refs.formularDialog.dialogIsShow = true;
    },
    updateRowStatusDetail(row) {
      if (!row.cancel) {
        if (row.data._rowstatus !== "i") {
          row.data._rowstatus = "u";
        }
      }
    },
    updateRowStatusDetail1(row) {
      if (!row.cancel) {
        if (row.data._rowstatus !== "i") {
          row.data._rowstatus = "u";
        }
      }
    },
    updateRowStatusDetail2(row) {
      if (!row.cancel) {
        if (row.data._rowstatus !== "i") {
          row.data._rowstatus = "u";
        }
      }
    },
    async confirmDeleteMaster(obj) {
      switch (this._actionClick) {
        case "DELETE_MST":
          //console.log('DELETE_MST');
          let dso = {
            type: "control",
            selpro: "ac_sel_6045015_master",
            updpro: "ac_upd_6045015_master",
            para: [this.mstData.PK],
            elname: ["_rowstatus", "PK", "TCO_COMPANY_PK", "FORM_TYPE", "FROM_YEAR", "TO_YEAR", "DESCRIPTION"],
            data: this.mstData,
          };
          this.mstData._rowstatus = "d";
          let rows = await this._dsoCall(dso, "update", false);
          if (rows) {
            this.initMasterData();
            this.onSearchLeft();
            this.showNotification("success", this.$t("delete_data_was_successfull"), "", 5000);
          }
          break;
        case "DELETE_DTL":
          this.$refs.grdDetail.deleteRows();
          this.$refs.grdDetail.saveData();
          await this._clearCache("N");
          setTimeout(() => {
            this.$refs.grdDetail1.loadData();
            this.$refs.grdDetail1_01.loadData();
            this.$refs.grdDetail2.loadData();
          }, 1000);
          break;
      }
    },
    onRowClickDetail1(row) {
      this.selectedDetail1Datas = row;
    },
    onRowClickDetail2(row) {
      this.selectedDetail2Datas = row;
    },
    openAccountDialog() {
      this.$refs.accountDialog.dialogIsShow = true;
    },
    mappingAccount(item) {
      if (this.selectedRow && this.selectedRow.column.datafield == "AC_CD") {
        if (this.multiSelectMode) {
          var _PRN_SEQ = 10;
          if (this.$refs.grdDetail.getDataSource().length > 0) {
            var grdDetailData = this.$refs.grdDetail.getDataSource();
            const max = Math.max.apply(
              Math,
              grdDetailData.map((o) => o.PRN_SEQ)
            );
            _PRN_SEQ = Number(max);
          }
          let obj = [];
          for (let i = 0; i < item.length; i++) {
            let e = item[i];
            if (i == 0) {
              let updRow = [
                {
                  datafield: "AC_CD",
                  value: e.AC_CD,
                },
                {
                  datafield: "TAC_ABACCTCODE_PK",
                  value: e.PK,
                },
                {
                  datafield: "PRN_ACNM",
                  value: e.AC_NM,
                },
                {
                  datafield: "PRN_LACNM",
                  value: e.AC_LNM,
                },
                {
                  datafield: "PRN_KACNM",
                  value: e.AC_KNM,
                },
                {
                  datafield: "PRN_LEVEL",
                  value: e.AC_LEVEL,
                },
                {
                  datafield: "PRN_LR",
                  value: e.DRCR_TYPE == "D" ? "L" : "R",
                },
                {
                  datafield: "FORM_TYPE",
                  value: this.mstData.FORM_TYPE,
                },
                {
                  datafield: "TCO_COMPANY_PK",
                  value: this.mstData.TCO_COMPANY_PK,
                },
              ];
              this.$refs.grdDetail.setArrCellSelected(updRow);
              this.multiSelectMode = false;
            } else {
              _PRN_SEQ = Number(_PRN_SEQ) + 10;
              let newRow = {
                TAC_KAFINANCEFORM_MST_PK: this.mstData.PK,
                GRP_ACCD: "01",
                PRN_SEQ: _PRN_SEQ,
                CODE: "",
                HEADER: "",
                TAC_ABACCTCODE_PK: e.PK,
                AC_CD: e.AC_CD,
                PRN_ACNM: e.AC_NM,
                PRN_LACNM: e.AC_LNM,
                PRN_KACNM: e.AC_KNM,
                PRN_CHK: "Y",
                PRN_LR: e.DRCR_TYPE == "D" ? "L" : "R",
                FONT_STYPE: "R",
                REM_CHK: "Y",
                PRN_COLOR: "0XFFFFFF",
                PRN_LEVEL: e.AC_LEVEL,
                FORMULAR: "",
                FORMULAR2: "",
                FORMULAR_ACC: "",
                FORMULAR_ACC2: "",
                FORM_TYPE: this.mstData.FORM_TYPE,
                TCO_COMPANY_PK: this.mstData.TCO_COMPANY_PK,
                _rowstatus: "i",
              };
              obj.push(newRow);
            }
          }
          let new_obj = [...obj, ...this.$refs.grdDetail.getDataSource()];
          // console.log('[vng-154/dvg] > file: 6045015.vue:1329 > mappingAccount > new_obj:', new_obj);
          this.$refs.grdDetail.setDataSource(new_obj);
        } else {
          let updRow = [
            {
              datafield: "AC_CD",
              value: item.AC_CD,
            },
            {
              datafield: "TAC_ABACCTCODE_PK",
              value: item.PK,
            },
            {
              datafield: "PRN_ACNM",
              value: item.AC_NM,
            },
            {
              datafield: "PRN_LACNM",
              value: item.AC_LNM,
            },
            {
              datafield: "PRN_KACNM",
              value: item.AC_KNM,
            },
            {
              datafield: "PRN_LEVEL",
              value: item.AC_LEVEL,
            },
            {
              datafield: "PRN_LR",
              value: item.DRCR_TYPE == "D" ? "L" : "R",
            },
            {
              datafield: "FORM_TYPE",
              value: this.mstData.FORM_TYPE,
            },
            {
              datafield: "TCO_COMPANY_PK",
              value: this.mstData.TCO_COMPANY_PK,
            },
          ];
          this.$refs.grdDetail.setArrCellSelected(updRow);
        }
      } else {
        this.txtAccountCode = item.AC_CD;
        this.txtAccountName = item.AC_NM;
      }
    },
    initMasterData() {
      this.mstData = {
        _rowstatus: "i",
        PK: "",
        TCO_COMPANY_PK: this.user.TCO_COMPANY_PK,
        FORM_TYPE: "",
        FROM_YEAR: "",
        TO_YEAR: "",
        DESCRIPTION: "",
      };
      if (this.$refs.grdDetail != undefined) this.$refs.grdDetail.Clear();
      if (this.$refs.grdDetail1 != undefined) this.$refs.grdDetail1.Clear();
      if (this.$refs.grdDetail1_01 != undefined) this.$refs.grdDetail1_01.Clear();
      if (this.$refs.grdDetail2 != undefined) this.$refs.grdDetail2.Clear();
    },

    async onRowClickDetail(row) {
      // console.log('[vng-154/dvg] > file: 6045015.vue:1355 > onRowClickDetail > row:', row);
      if (this.selectedDetailDatas && this.selectedDetailDatas.data) {
        if (row.data.PK == this.selectedDetailDatas.data.PK) {
          return;
        }
      }
      await this._clearCache("N");
      this.selectedDetailDatas = row;
      this.searchDetail1(row.data.PK, row.data.PRN_LR);
      this.l_prn_lr = row.data.PRN_LR;
      this.l_tac_kafinanceform_pk = row.data.PK;
      // console.log(this.l_tac_kafinanceform_pk);
      this.l_company_pk = row.data.TCO_COMPANY_PK;
      this.searchDetail2(row.data.PK);
    },
    async onChangGrid(args, data, isUpdated) {
      if (data && data.GRP_ACCD != "01") {
        data.TAC_ABACCTCODE_PK = "";
      }
      // console.log(row);
    },
    onRowClickLeft(item) {
      // console.log(item);
      this.searchMaster(item.PK);
    },
    async searchDetail() {
      await this._clearCache("N");
      if (this.$refs.grdDetail) {
        this.$refs.grdDetail.loadData();
      }
    },
    async searchDetail1(p_tac_kafinanceform_pk, p_lr) {
      await this._clearCache("N");
      if (p_tac_kafinanceform_pk.toString().indexOf("-") > 0) {
        return;
      }
      //var dso = {}
      if (p_lr != "C") {
        this.$refs.grdDetail1.loadData();
      }
      if (p_lr == "C") {
        this.$refs.grdDetail1_01.loadData();
      }
    },
    async searchDetail2(p_tac_kafinanceform_pk) {
      await this._clearCache("N");
      if (p_tac_kafinanceform_pk.toString().indexOf("-") > 0) {
        return;
      }
      this.$refs.grdDetail2.loadData();
    },
    async searchMaster(p_tac_kafinanceform_mst_pk) {
      await this._clearCache("N");
      const dso = {
        type: "control",
        selpro: "ac_sel_6045015_master",
        para: [p_tac_kafinanceform_mst_pk],
      };
      let row = await this._dsoCall(dso, "select", false);

      if (row) {
        this.mstData = {
          ...row,
        };
        this.dtYearFrmCopy = Number(this.mstData.TO_YEAR) + 1 + "0101";
        // console.log('vng-154-dvg^_^: > file: 6045015.vue > line 1471 > searchMaster > this.dtYearFrmCopy ', this.dtYearFrmCopy );
        this.dtYearToCopy = Number(this.mstData.TO_YEAR) + 1 + "0101";
        // console.log('vng-154-dvg^_^: > file: 6045015.vue > line 1473 > searchMaster > this.dtYearToCopy', this.dtYearToCopy);
        this.searchDetail();
      }
    },
    onAddNew() {
      this.initMasterData();
      this.l_tac_kafinanceform_pk = null;
    },
    async onSave() {
      let lchksave = false;
      if (this.mstData.TO_YEAR == "" || this.mstData.TO_YEAR == "null" || this.mstData.TO_YEAR == null || this.mstData.TO_YEAR == undefined) {
        lchksave = true;
      }
      if (this.mstData.FROM_YEAR == "" || this.mstData.FROM_YEAR == "null" || this.mstData.FROM_YEAR == null || this.mstData.FROM_YEAR == undefined) {
        lchksave = true;
      }
      if (this.mstData.FORM_TYPE == "" || this.mstData.FORM_TYPE == "null" || this.mstData.FORM_TYPE == null || this.mstData.FORM_TYPE == undefined) {
        lchksave = true;
      }
      if (lchksave == true) {
        this.showNotification("warning", this.$t("pls_input_from_year_to_year_form_type"), "", 3000);
        return;
      }
      let dso = {
        type: "control",
        selpro: "ac_sel_6045015_master",
        updpro: "ac_upd_6045015_master",
        para: [this.mstData.PK],
        elname: ["_rowstatus", "PK", "TCO_COMPANY_PK", "FORM_TYPE", "FROM_YEAR", "TO_YEAR", "DESCRIPTION"],
        data: this.mstData,
      };
      if (this.mstData._rowstatus !== "i") {
        this.mstData._rowstatus = "u";
      }
      let rows = await this._dsoCall(dso, "update", false);
      if (rows) {
        this.mstData = {
          ...rows,
        };
        this.showNotification("success", this.$t("save_data_was_successfull"), "", 3000);
      }
    },
    onDelete() {
      if (!this.mstData.PK) {
        return this.showNotification("warning", this.$t("please_save_data_firstly"), "", 5000);
      }
      this._actionClick = "DELETE_MST";
      this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_to_delete"), "warning");
    },
    onCopy() {
      if (this.mstData.PK != "") {
        if (this.dtYearFrmCopy == "" || this.dtYearToCopy == "") {
          this.$refs.alertDialog.showAlert("error", "Error", "please_choose_year_to_copy");
          return;
        }
        this.$refs.CopyDialog.showConfirm(this.$t("are_you_sure_you_want_copy_data"), "info");
      } else {
        this.$refs.alertDialog.showAlert("error", "Error", "please_choose_data_to_copy");
        return;
      }
    },
    async onCopyDso() {
      const dso = {
        type: "process",
        updpro: "AC_PRO_6045015_FDESIGN_COPY",
        para: [this.mstData.PK, this.mstData.TCO_COMPANY_PK, this.mstData.FORM_TYPE, this.dtYearFrmCopy.substr(0, 4), this.dtYearToCopy.substr(0, 4)],
      };
      const result = await this._dsoCall(dso, "process", true);
      if (result && result.length > 0) {
        this.onSearchLeft();
        this.searchMaster(result[0].PK);
      }
    },
    async onAddNewDetail() {
      if (!this.mstData.PK) {
        let lchksave = false;
        if (this.mstData.TO_YEAR == "" || this.mstData.TO_YEAR == "null" || this.mstData.TO_YEAR == null || this.mstData.TO_YEAR == undefined) {
          lchksave = true;
        }
        if (this.mstData.FROM_YEAR == "" || this.mstData.FROM_YEAR == "null" || this.mstData.FROM_YEAR == null || this.mstData.FROM_YEAR == undefined) {
          lchksave = true;
        }
        if (this.mstData.FORM_TYPE == "" || this.mstData.FORM_TYPE == "null" || this.mstData.FORM_TYPE == null || this.mstData.FORM_TYPE == undefined) {
          lchksave = true;
        }
        if (lchksave == true) {
          this.showNotification("warning", this.$t("pls_input_from_year_to_year_form_type"), "", 3000);
          return;
        }

        await this.onSave();
      }

      var _PRN_SEQ = 10;
      if (this.$refs.grdDetail.getDataSource().length > 0) {
        var grdDetailData = this.$refs.grdDetail.getDataSource();
        const max = Math.max.apply(
          Math,
          grdDetailData.map((o) => o.PRN_SEQ)
        );
        //console.log("max:", max)
        _PRN_SEQ = Number(max) + 10;
      }
      this.$refs.grdDetail.addRowStruct({
        TAC_KAFINANCEFORM_MST_PK: this.mstData.PK,
        GRP_ACCD: "03",
        PRN_SEQ: _PRN_SEQ,
        CODE: "",
        HEADER: "",
        TAC_ABACCTCODE_PK: "",
        AC_CD: "",
        PRN_ACNM: "",
        PRN_LACNM: "",
        PRN_KACNM: "",
        PRN_CHK: "Y",
        PRN_LR: "L",
        FONT_STYPE: "R",
        REM_CHK: "Y",
        PRN_COLOR: "0XFFFFFF",
        PRN_LEVEL: "1",
        FORMULAR: "",
        FORMULAR2: "",
        FORMULAR_ACC: "",
        FORMULAR_ACC2: "",
        FORM_TYPE: this.mstData.FORM_TYPE,
        TCO_COMPANY_PK: this.mstData.TCO_COMPANY_PK,
      });
      this.l_tac_kafinanceform_pk = null;
      if (this.$refs.grdDetail1 != undefined) this.$refs.grdDetail1.Clear();
      if (this.$refs.grdDetail1_01 != undefined) this.$refs.grdDetail1_01.Clear();
      if (this.$refs.grdDetail2 != undefined) this.$refs.grdDetail2.Clear();
    },
    async onSaveDetail() {
      if (!this.mstData.PK) {
        await this.onSave();
      }
      this.$refs.grdDetail.saveData();
    },
    async onCallSaveResult() {
      if (this.selectedDetailDatas && this.selectedDetailDatas.data && this.selectedDetailDatas.data.PK) {
        await this._clearCache("N");
        this.searchDetail1(this.selectedDetailDatas.data.PK, this.selectedDetailDatas.data.PRN_LR);
        this.l_prn_lr = this.selectedDetailDatas.data.PRN_LR;
        this.l_tac_kafinanceform_pk = this.selectedDetailDatas.data.PK;
        // console.log(this.l_tac_kafinanceform_pk);
        this.l_company_pk = this.selectedDetailDatas.data.TCO_COMPANY_PK;
        this.searchDetail2(this.selectedDetailDatas.data.PK);
      }
    },
    async onSaveDetail1() {
      if (!this.selectedDetailDatas.data.PK.toString().indexOf("-") > 0) {
        return this.showNotification("warning", this.$t("please_save_master_data_firstly"), "", 5000);
      }

      this.gridDetail1List.forEach((e) => {
        e.TAC_KAFINANCEFORM_PK = this.selectedDetailDatas.data.PK;
      });

      if (this.selectedDetailDatas.data.PRN_LR !== "C") {
        this.$refs.grdDetail1.saveData();
      }
      if (this.selectedDetailDatas.data.PRN_LR == "C") {
        this.$refs.grdDetail1_01.saveData();
      }
    },
    async onSaveDetail2() {
      if (!this.selectedDetailDatas.data.PK.toString().indexOf("-") > 0) {
        return this.showNotification("warning", this.$t("please_save_master_data_firstly"), "", 5000);
      }
      this.$refs.grdDetail2.saveData();
    },
    async onDeleteDetail() {
      if (this.selectedDetailDatas.length == 0) {
        return this.showNotification("warning", this.$t("please_select_row_to_delete"), "", 3000);
      }
      this._actionClick = "DELETE_DTL";
      this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_delete_this_rows"), "warning", false);
    },
    onDeleteDetail1() {
      if (!this.selectedDetail1Datas.data.PK) {
        return this.showNotification("warning", this.$t("please_select_row_to_delete"), "", 3000);
      }
      if (this.selectedDetailDatas.data.PRN_LR !== "C") {
        this.$refs.grdDetail1.deleteRows();
      }
      if (this.selectedDetailDatas.data.PRN_LR == "C") {
        this.$refs.grdDetail1_01.deleteRows();
      }
    },
    onDeleteDetail2() {
      if (!this.selectedDetail2Datas.data.PK) {
        return this.showNotification("warning", this.$t("please_select_row_to_delete"), "", 3000);
      }
      this.$refs.grdDetail2.deleteRows();
    },
    async onSearchLeft() {
      this.$refs.grdLeft.loadData();
      this.initMasterData();
    },
    async onReport() {
      let p_param = [
        this.mstData.TCO_COMPANY_PK,
        "", //account code
        "", //level
        this.mstData.FORM_TYPE,
        this.mstData.PK,
      ];
      let report_path = "";
      let report_name = "";
      let excel = [];
      var Com_info = this.companyList.find((x) => x.PK == this.mstData.TCO_COMPANY_PK);
      let l_company = Com_info.TEXT;
      var formType_info = this.typeList.find((x) => x.CODE == this.mstData.FORM_TYPE);
      let l_form_type = formType_info.NAME;
      report_path = "report/60/45/rpt_6045015_Rpt_Des_Form.xlsx";
      report_name = "rpt_Des_Form" + "_" + this.user.USER_ID + ".xlsx";

      excel = [
        //sheet1
        {
          sheet: 1,
          insertRange: [
            {
              range: "A1:V4",
              data: {
                COMPANY: l_company,
                FORM_TYPE: l_form_type,
              },
            }, //header
          ],
          insertRows: [
            {
              startRow: 6,
              proc: "AC_RPT_6045015_DES_FORM",
              params: [...p_param],
            },
          ],
        },
      ];

      if (!report_path) {
        this.showNotification("danger", this.$t("please_select_report"), "", 4000);
        return;
      }
      const res = await this.$axios.$get("/dso/makereport", {
        responseType: "blob",
        params: {
          template: report_path,
          excel: JSON.stringify(excel),
        },
      });
      if (res && res.size > 0) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
      this.isProcessing = false;
    },
    toggleLeft() {
      if (this.showLeft == true) {
        this.showLeft = false;
        this.leftCols = 0;
        this.centerCols = 9;
        if (this.showright == false) {
          this.centerCols = 12;
        } else {
          this.centerCols = 9;
        }
      } else {
        this.showLeft = true;
        this.leftCols = 2;
        //this.$refs.grdLeft.instance.refresh();
        //this.$refs.grdLeft.reRender();
        this.centerCols = 7;
        if (this.showright == false) {
          this.centerCols = 10;
        } else {
          this.centerCols = 7;
        }
      }
    },
    toggleright() {
      if (this.showright == true) {
        this.showright = false;
        this.rightCols = 0;
        this.centerCols = 12;
        if (this.showLeft == false) {
          this.centerCols = 12;
        } else {
          this.centerCols = 10;
        }
      } else {
        this.showright = true;
        this.rightCols = 3;
        //this.$refs.grdDetail1.instance.refresh();
        // this.$refs.grdDetail1.reRender();
        // this.$refs.grdDetail1_01.reRender();
        // this.$refs.grdDetail2.instance.refresh();
        // this.$refs.grdDetail2.reRender();
        this.centerCols = 9;
        if (this.showLeft == false) {
          this.centerCols = 9;
        } else {
          this.centerCols = 7;
        }
      }
    },
  },
};
</script>

<style>
.grdDetailBold {
  font-weight: bold;
}

.grdDetailNormal {
  font-weight: normal;
}

.grdDetailItalic {
  font-weight: italic;
}
</style>
