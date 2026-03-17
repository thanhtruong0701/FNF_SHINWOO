<template>
<v-dialog id="bank-dialog" max-width="1400" v-model="dialogIsShow">
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("get_many_item") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
      <v-row dense>
        <v-col md="1">
          <BaseSelect :label="$t('lang')" v-model="itemLang" :lstData="lstLang" item-text="CODE_NM" item-value="CODE" />
        </v-col>
        <v-col md="3">
          <BaseSelect :label="$t('lang')" v-model="itemGrp" :lstData="lstGrp" item-text="GRP_NM" item-value="PK" :text_all="$t('all')" />
        </v-col>
        <v-col md="3">
          <BaseInput :label="$t('item')" v-model="txtItem" @keyPressEnter="onClick('search')" />
        </v-col>
        <v-col md="1">
          <div class="d-flex justify-center">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <BaseGridView column-resizing-mode="widget" ref="grdI" :setting="true" :multiselect="true" :selectionmode="'multiplerows'" :height="limitHeightGrdI" :header="headerGrdI" sel_procedure="LG_SEL_9510020_POPUP_3_NOCACHE" :filter_paras="[
              this.itemLang,
              this.itemGrp,
              this.txtItem,
              '',
              this.user.TCO_COMPANY_PK,
            ]" @cellDblClick="onDblClickCell">
        </BaseGridView>
      </v-row>
      <v-row dense>
        <v-col md="7"></v-col>
        <v-col md="2">
          <BaseCheckbox :label="$t('duplicate')" v-model="chkDuplicate" true-value="Y" false-value="N" />
        </v-col>
        <v-col md="3">
          <div class="d-flex justify-center">
            <BaseButton icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onClick('add')" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('delete')" />
            <BaseButton icon_type="select" :btn_text="$t('select')" :disabled="isProcessing" @onclick="onClick('select')" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <BaseGridView ref="grdIS" column-resizing-mode="widget" :selectionmode="'singlerow'" :height="limitHeightGrdI" :header="headerGrdI">
        </BaseGridView>
      </v-row>
    </v-container>
  </v-card>
</v-dialog>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  props: {
    callBackData: {
      type: Array,
      default () {
        return [];
      },
    },
  },

  components: {},

  data: () => ({
    itemLang: "",
    lstLang: [{
        CODE_NM: "VIE",
        CODE: "VIE",
      },
      {
        CODE_NM: "ENG",
        CODE: "ENG",
      },
      {
        CODE_NM: "KOR",
        CODE: "KOR",
      },
    ],
    dialogIsShow: false,
    lstGrp: [],
    itemGrp: "",
    headerGrdI: [],
    txtItem: "",
    chkDuplicate: "N",
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {
    dialogIsShow(val) {
      if (val) {
        // bi loi delay nen phai setimeout, code chay nhanh nen chua kip load ref cua popup.
        setTimeout(() => {
          // this.$refs.grdI.loadData();
        }, 10);
      }
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrdI() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.35;
      }
    },
  },

  methods: {
    onDblClickCell(row) {
      const obj = row.data;
      if (this.chkDuplicate == "Y") {
        this.$refs.grdIS.addRowStruct({
          ...obj,
          _rowstatus: null,
        });
      } else {
        const lstItemCheck = this.$refs.grdIS.getDataSource();
        let check = true;
        lstItemCheck.forEach((ee1) => {
          if (ee1.PK == obj.PK) {
            check = false;
          }
        });
        if (check) {
          this.$refs.grdIS.addRowStruct({
            ...obj,
            _rowstatus: null,
          });
        }
      }
    },
    onDelete() {
      // let gridControl = this.$refs.grdIS.getControl();
      // let arrIndex = gridControl.getselectedrowindex();
      // gridControl.deleterow(arrIndex);
      let rowSel = this.$refs.grdIS.getSelectedRows()
      // console.log('1 ', rowSel);
      let arrData = this.$refs.grdIS.getDataSource()
      // console.log('2 ', arrData);
      let arrAfter = arrData.filter(item => item.RANDPK != rowSel[0].RANDPK)
      // console.log('3 ', arrAfter);
      this.$refs.grdIS.setDataSource(arrAfter)
    },
    onAdd() {
      let _data = this.$refs.grdI.getSelectedRows();
      if (this.chkDuplicate == "Y") {
        _data.forEach((ee1) => {
          let randPK = parseInt(Math.random() * 1000000)
          this.$refs.grdIS.addRowStruct({
            ...ee1,
            _rowstatus: "",
            RANDPK: randPK,
          });
        });
      } else {
        const lstItemCheck = this.$refs.grdIS.getDataSource();
        _data.forEach((ee1) => {
          let randPK = parseInt(Math.random() * 1000000)
          let check = true;
          lstItemCheck.forEach((ee2) => {
            if (ee2.PK == ee1.PK) {
              check = false;
            }
          });
          if (check) {
            this.$refs.grdIS.addRowStruct({
              ...ee1,
              _rowstatus: "",
              RANDPK: randPK,
            });
          }
        });
      }
      this.$refs.grdI.ClearSel();
    },
    onSelect() {
      let _data2 = this.$refs.grdIS.getDataSource();
      this.$emit("callBackData", _data2);
      this.$refs.grdIS.Clear();
      this.$refs.grdI.Clear();
      this.dialogIsShow = false;
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdI.Clear();
          this.$refs.grdI.loadData();
          break;
        case "add":
          this.onAdd()
          break;
        case "delete":
          this.onDelete()
          break;
        case "select":
          this.onSelect()
          break;
      }
    },
    async getDataList() {
      const resGrp = await this._getDataList("LG_SYS_GET_GROUP_ITEM_COMPANY_NODEJS", [
        this.user.PK,
        this.user.PR_LEVEL,
        "Y|Y||||",
        this.user.TCO_COMPANY_PK,
      ]);
      if (resGrp.length > 0) {
        this.lstGrp = resGrp;
      }
      this.itemLang = this.user.USER_LANGUAGE;
    },
    initHeader() {
      this.headerGrdI = [{
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          hidden: true,
          allowEditing: false,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          width: 160,
          hidden: false,
          allowEditing: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: 200,
          hidden: false,
          allowEditing: false,
        },
        {
          dataField: "TLG_IT_ITEMGRP_PK",
          caption: this.$t("tlg_it_itemgrp_pk"),
          width: 120,
          hidden: true,
          allowEditing: false,
        },
        {
          dataField: "IT_GRP",
          caption: this.$t("item_group"),
          width: 220,
          hidden: false,
          allowEditing: false,
        },
        {
          dataField: "UOM",
          caption: this.$t("uom"),
          width: 120,
          hidden: false,
          allowEditing: false,
        },
        {
          dataField: "PUR_PRICE",
          caption: this.$t("pur_price"),
          width: 120,
          hidden: false,
          allowEditing: false,
          formatFloat: 5,
          dataType: "number",
        },
        {
          dataField: "SALE_PRICE",
          caption: this.$t("u_price"),
          width: 120,
          hidden: false,
          allowEditing: false,
          formatFloat: 5,
          dataType: "number",
        },
        {
          dataField: "PROD_PRICE",
          caption: this.$t("prod_price"),
          width: 120,
          hidden: false,
          allowEditing: false,
          formatFloat: 5,
          dataType: "number",
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
          width: 180,
          hidden: false,
          allowEditing: false,
        },
      ];
      //  {
      //     dataField: "SEQ",
      //     caption: this.$t("seq"),
      //     dataType: "date",
      //     width: 120,
      //     allowEditing: false,
      //     hidden: true,
      //     lookup: {
      //       dataSource: this.lstST,
      //       displayExpr: "NAME",
      //       valueExpr: "CODE",
      //     },
      //     formatFloat: 2,
      //     dataType: "number",
      //   },
    },
  },
};
</script>

<style>
</style>
