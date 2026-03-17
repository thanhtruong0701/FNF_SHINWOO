<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="4" class="pr-3">
      <v-row class="pt-1" dense>
        <v-col md="12">
          <BaseSelect :label="$t('group')" v-model="itemGroupCompany" :lstData="lstGroupCompany" item-text="CODEDESC" item-value="CODEKEY" :text_all="$t('all')" />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <BaseInput :label="$t('item')" v-model="txtItem" @keyPressEnter="onClick('search')" />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <BaseInput :label="$t('alter_item')" v-model="txtAlterItem" @keyPressEnter="onClick('search')" />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="3">
          <BaseDatePicker v-model="txtMonth" :label="$t('month')" class="px-0" month default></BaseDatePicker>
        </v-col>
        <v-col md="3">
          <BaseSelect :label="$t('select_item')" v-model="itemSelItem" :lstData="lstSelItem" item-text="TEXT" item-value="VAL" />
        </v-col>
        <v-col md="2" class="d-flex align-center">
          <BaseCheckbox :label="$t('have_alter')" true-value="Y" false-value="N" v-model="chkboxHaveAlter" />
        </v-col>
        <v-col md="4" class="d-flex justify-center">
          <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('search')" />
        </v-col>
        <!-- <v-col md="2" class="d-flex justify-start">
          <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('saveM')" />
        </v-col> -->
      </v-row>
      <v-row>
        <DataGridView column-resizing-mode="widget" ref="grdViewSearch" :header="headerGrdViewSearch" :max_height="limitHeightGrdSearch" select_mode="'singlerow'" sel_procedure="LG_SEL_4025040_1" upd_procedure="LG_UPD_4025040_1" :filter_paras="[ itemSelItem, itemGroupCompany, txtItem, txtAlterItem, chkboxHaveAlter, txtMonth, ]" :update_paras="['PK', 'DATE_FROM', 'DATE_TO']" @cellClickData="onClickCellGrdSearch" />
      </v-row>
    </v-col>
    <v-col md="8">
      <v-row class="pt-1 pl-3" dense>
        <v-col md="5" class="d-flex align-center">
          <b> {{ this.$t("alterable_items") }} </b>
        </v-col>
        <v-col md="2">
          <BaseDatePicker v-model="fromDate" :label="$t('from_date')" />
        </v-col>
        <v-col md="2">
          <BaseDatePicker v-model="toDate" :label="$t('to_date')" />
        </v-col>
        <v-col md="3">
          <v-row class="pl-2 pt-1 pr-5 d-flex align-center">
            <BaseButton btn_type="icon" icon_type="new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onClick('new')" />
            <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('delete')" />
            <BaseButton btn_type="icon" icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClick('undelete')" />
            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick('save')" />
          </v-row>
        </v-col>
      </v-row>

      <!-- Alter Grid -->
      <v-row align="center" justify="center">
        <v-col md="12">
          <DataGridView ref="grdViewAlter" :header="headerGrdViewAlter" column-resizing-mode="widget" :max_height="limitHeightGrdDetail" :auto_load="false" :editable="true" :gridfilter="false" headertype="1" select_mode="'singlerow'" sel_procedure="LG_SEL_4025040_2" upd_procedure="LG_UPD_4025040_2" :filter_paras="[flagItem, itemPK, fromDate]" :update_paras="paraUpdGrdAlter" @setDataSource="onAfterLoadGrid" @cellDblClick="onDblClickCellGrdSearch" />
        </v-col>
      </v-row>
    </v-col>
  </v-row>

  <!-- Dialog new item -->
  <free-item-dialog ref="freeIDialog" @callBackData="callBackGetItem"></free-item-dialog>

  <!-- Dialog change item -->
  <free-item-dialog ref="freeIDialogChange" @callBackData="callBackChangeItem"></free-item-dialog>
</v-container>
</template>

<script>
import FreeItemDialog from "@/components/dialog/FreeItemDialog";
export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    FreeItemDialog,
  },

  data: () => ({
    itemGroupCompany: "",
    lstGroupCompany: [],
    txtItem: "",
    txtAlterItem: "",
    itemSelItem: "",
    lstSelItem: [{ TEXT: "Item", VAL: "0", }, { TEXT: "STTItem", VAL: "1", }, ],
    chkboxHaveAlter: "Y",
    txtMonth: "",
    headerGrdViewSearch: [],
    headerGrdViewAlter: [],
    flagItem: "",
    itemPK: "",
    fromDate: "",
    toDate: "",
    paraUpdGrdAlter: [ "PK", "TLG_IT_ITEM_PK", "ALTER_ITEM_PK", "ITEM_CODE", "ITEM_NAME", "ITEM_UOM", "ALTER_QTY", "ALTER_TYPE", "VALID_FROM", "VALID_TO", "DESCRIPTION", "FLAG", ],
    itemCode: "",
  }),

  async created() {
    await this.getDataList();
    await this.initHeaderGrdView();
  },

  mounted() {},

  watch: {
    chkboxHaveAlter() {
      this.itemPK = "";
      this.$refs.grdViewAlter.Clear();
      this.$refs.grdViewSearch.loadData();
    },
  },

  computed: {
    limitHeightGrdSearch() {
      return 700;
    },

    limitHeightGrdDetail() {
      return 800;
    },

    user() {
      return this.$store.getters["auth/user"];
    },
  },

  methods: {
    onDblClickCellGrdSearch(data) {
      if (
        data.column.dataField === "ITEM_CODE" ||
        data.column.dataField === "ITEM_NAME"
      ) {
        this.$refs.freeIDialogChange.dialogIsShow = true;
      }
    },

    callBackChangeItem(data) {
      if (data) {
        const row = data[0];
        this.$refs.grdViewAlter.setCellSelected( "TLG_IT_ITEM_PK", row.TLG_IT_ITEM_PK );
        this.$refs.grdViewAlter.setCellSelected("ITEM_CODE", row.ITEM_CODE);
        this.$refs.grdViewAlter.setCellSelected("ITEM_NAME", row.ITEM_NAME);
        this.$refs.grdViewAlter.setCellSelected("ITEM_UOM", row.UOM);
      } else {
        this.showNotification("warning", this.$t("no_row_selected"), "", 2000);
      }
    },
    callBackGetItem(res) {
      if (res) {
        const data = this.$refs.grdViewAlter.dataList;
        let check = true;
        data.forEach((row) => {
          res.forEach((row2) => {
            if (
              row.ITEM_CODE === row2.ITEM_CODE ||
              this.itemCode === row2.ITEM_CODE
            ) {
              this.showNotification( "warning", this.$t("duplicate_item"), "", 2000 );
              check = false;
            }
          });
        });
        if (check) {
          const month =
            (new Date().getMonth() + 1).toString().length == 1 ?
            "0" + (new Date().getMonth() + 1) :
            new Date().getMonth() + 1;
          const day =
            new Date().getDate().toString().length == 1 ?
            `0${new Date().getDate()}` :
            new Date().getDate();
          const curDate = "" + new Date().getFullYear() + month + day;
          res.forEach((row) => {
            this.$refs.grdViewAlter.addRowStruct({
              TLG_IT_ITEM_PK: this.$refs.grdViewSearch.selectedDatas[0].PK,
              ALTER_ITEM_PK: row.TLG_IT_ITEM_PK,
              ITEM_CODE: row.ITEM_CODE,
              ITEM_NAME: row.ITEM_NAME,
              ITEM_UOM: row.UOM,
              ALTER_QTY: 1,
              FLAG: this.itemSelItem,
            });
          });
        }
      } else {
        this.showNotification("warning", this.$t("no_row_selected"), "", 2000);
      }
    },

    onAfterLoadGrid() {
      setTimeout(() => {
        // code
      }, 100);
    },

    onClickCellGrdSearch(item) {
      if (item.PK != this.itemPK) {
        this.flagItem = this.itemSelItem;
        this.itemPK = item.PK;
        this.itemCode = item.ITEM_CODE;
        this.fromDate = item.DATE_FROM ? item.DATE_FROM.replace(/-/g, "") : "";
        this.toDate = item.DATE_TO ? item.DATE_TO.replace(/-/g, "") : "";
        this.$refs.grdViewAlter.loadData();
      }
    },

    async onClick(action) {
      switch (action) {
        case "search":
          this.itemPK = "";
          this.$refs.grdViewAlter.Clear();
          this.$refs.grdViewSearch.loadData();
          break;
        case "new":
          if (this.$refs.grdViewSearch.selectedDatas.length > 0) {
            this.$refs.freeIDialog.dialogIsShow = true;
          } else {
            this.showNotification( "warning", this.$t("no_row_selected"), "", 2000 );
          }
          break;
        case "delete":
          this.$refs.grdViewAlter.deleteRows();
          break;
        case "undelete":
          this.$refs.grdViewAlter.unDeleteRows();
          break;
        case "save":
          // thằng này check seleted row bên grd master
          if (this.$refs.grdViewSearch.selectedDatas.length > 0) {
            //  biến data này xài cho nhiều đoạn code
            const data = this.$refs.grdViewAlter.dataList;

            // check from date null
            const month =
              (new Date().getMonth() + 1).toString().length == 1 ?
              "0" + (new Date().getMonth() + 1) :
              new Date().getMonth() + 1;
            const day =
              new Date().getDate().toString().length == 1 ?
              `0${new Date().getDate()}` :
              new Date().getDate();
            const curDate = "" + new Date().getFullYear() + month + day;
            if (this.$refs.grdViewSearch.selectedDatas[0].DATE_FROM == null) {
              this.$refs.grdViewSearch.setCellSelected("DATE_FROM", curDate);
            }

            // gán from, to date từ master qua detail
            // tên cột, giá trị, id dòng, tên cột id dòng (mặc định là cột PK)
            // setCellValue(p_datafield, p_value, p_pk, p_field_name = "PK")
            data.forEach((row) => {
              if (row._rowstatus !== "d") {
                this.$refs.grdViewAlter.setCellValue(
                  "VALID_FROM",
                  this.fromDate,
                  row.PK
                );
                this.$refs.grdViewAlter.setCellValue(
                  "VALID_TO",
                  this.toDate,
                  row.PK
                );
              }
            });

            // check qty != 0 và from date
            let check = true;
            // const data = this.$refs.grdViewAlter.dataList;
            for (let i = 0; i < data.length; i++) {
              if (data[i].ALTER_QTY == null || data[i].ALTER_QTY <= 0) {
                this.showNotification( "danger", this.$t("alter_qty_more_than_0"), this.$t("line_at_" + (i + 1)), 2000 );
                check = false;
              }
              if (data[i].VALID_FROM == null || data[i].VALID_FROM == "") {
                this.showNotification( "danger", this.$t("from_date_empty"), this.$t("line_at_" + (i + 1)), 2000 );
                check = false;
              }
            }
            if (check) {
              this.$refs.grdViewAlter.saveData();
            }
          } else {
            this.showNotification( "warning", this.$t("no_row_selected"), "", 2000 );
          }
          break;
        case "saveM":
          this.$refs.grdViewSearch.saveData();
          break;
      }
    },

    async getDataList() {
      this.lstGroupCompany = await this._getItemGroup();
    },

    initHeaderGrdView() {
      this.headerGrdViewSearch = [
        { dataField: "PK", caption: this.$t("pk"), allowEditing: false, visible: false, },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, },
        { dataField: "UOM", caption: this.$t("uom"), allowEditing: false, },
        { dataField: "DATE_FROM", caption: this.$t("date_from"), allowEditing: false, dataType: "date", },
        { dataField: "DATE_TO", caption: this.$t("date_to"), allowEditing: false, dataType: "date", },
      ];

      this.headerGrdViewAlter = [
        // PK, TLG_IT_ITEM_PK, ALTER_ITEM_PK, ITEM_CODE, ITEM_NAME, ITEM_UOM, ALTER_QTY, ALTER_TYPE, VALID_FROM, VALID_TO, DESCRIPTION, FLAG
        // pk, tlg_it_item_pk, alter_item_pk, item_code, item_name, item_uom, alter_qty, alter_type, valid_from, valid_to, description, flag
        { dataField: "PK", caption: this.$t("pk"), allowEditing: false, visible: false, },
        { dataField: "TLG_IT_ITEM_PK", caption: this.$t("tlg_it_item_pk"), allowEditing: false, visible: false, },
        { dataField: "ALTER_ITEM_PK", caption: this.$t("alter_item_pk"), allowEditing: false, visible: false, },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, },
        { dataField: "ITEM_UOM", caption: this.$t("item_uom"), allowEditing: true, },
        { dataField: "ALTER_QTY", caption: this.$t("alter_qty"), allowEditing: true, formatFloat: 2, dataType: "number", },
        { dataField: "ALTER_TYPE", caption: this.$t("alter_type"), allowEditing: true, dataType: "date", visible: false, },
        { dataField: "VALID_FROM", caption: this.$t("valid_from"), allowEditing: true, dataType: "date", visible: false, },
        { dataField: "VALID_TO", caption: this.$t("valid_to"), allowEditing: true, dataType: "date", visible: false, },
        { dataField: "DESCRIPTION", caption: this.$t("description"), allowEditing: true, },
        { dataField: "FLAG", caption: this.$t("flag"), allowEditing: true, visible: false, },
      ];
    },
  },
};
</script>
