<template>
  <v-dialog id="bank-dialog" max-width="1000" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("get_one_item") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pa-2" v-resize="onResize">
        <v-row dense>
          <v-col md="2">
            <BaseSelect
              :label="$t('group')"
              v-model="itemGrp"
              :lstData="lstGrp"
              item-text="GRP_CDNM"
              item-value="PK"
            />
          </v-col>
          <v-col md="2">
            <BaseInput
              :label="$t('item_code')"
              v-model="txtItemCode"
              @keyPressEnter="onClick('search')"
            />
          </v-col>
          <v-col md="2">
            <BaseInput
              :label="$t('item_name')"
              v-model="txtItemName"
              @keyPressEnter="onClick('search')"
            />
          </v-col>
          <v-col md="2">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="search"
                :btn_text="$t('search')"
                :disabled="isProcessing"
                @onclick="onClick('search')"
              />
            </div>
          </v-col>
          <v-col md="2">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="select"
                :btn_text="$t('select')"
                :disabled="isProcessing"
                @onclick="onClick('select')"
              />
            </div>
          </v-col>
          <v-col md="2">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="delete"
                :btn_text="$t('delete')"
                :disabled="isProcessing"
                @onclick="onClick('delete')"
              />
            </div>
          </v-col>
        </v-row>
        <v-row dense>
          <BaseGridView
            column-resizing-mode="widget"
            ref="grdView"
            :setting="true"
            :height="limitHeightGrdView"
            :header="headerGrdView"
            selectionmode="singlerow"
            sel_procedure="LG_SEL_9525010_POPUP_4_NOCACHE"
            :filter_paras="[
              this.itemGrp,
              this.txtItemCode,
              this.txtItemName,
              this.user.TCO_STITEM_PK,
            ]"
            @cellDblClick="onDblClickCell"
            @cellClick="onClickCell"
          >
          </BaseGridView>
        </v-row>
      </v-container>
    </v-card>
  </v-dialog>
</template>

<script>
// form tham khảo 4025000, 5070010, 8040070, 8050050
export default {
  layout: "default",
  middleware: "user",
  props: {
    callBackData: {
      type: Array,
      default() {
        return [];
      },
    },
  },

  components: {},

  data: () => ({
    dialogIsShow: false,
    headerGrdView: [],
    itemGrp: "",
    lstGrp: [],
    txtItemCode: "",
    txtItemName: "",
    itemCell: {},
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
          // this.$refs.grdView.loadData();
        }, 10);
      }
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrdView() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.8;
      }
    },
  },

  methods: {
    onClickCell(cell) {
      this.itemCell = cell.data;
    },
    onDblClickCell(row) {
      let _data = [row.data];
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdView.loadData();
          break;
        case "select":
          let _data = [this.itemCell];
          this.$emit("callBackData", _data);
          this.dialogIsShow = false;
          break;
        case "delete":
          let _data2 = [
            {
              PK: "",
              ITEM_CODE: "",
              ITEM_NAME: "",
              TLG_IT_ITEMGRP_PK: "",
              IT_GRP: "",
              UOM: "",
              UNIT_PRICE: "",
              DESCRIPTION: "",
            }
          ];
          this.$emit("callBackData", _data2);
          this.dialogIsShow = false;
          break;
      }
    },
    async getDataList() {
      const resGrp = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["2"]
      );
      if (resGrp.length > 0) {
        this.lstGrp = resGrp;
      }
    },
    initHeader() {
      this.headerGrdView = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "TLG_IT_ITEMGRP_PK",
          caption: this.$t("tlg_it_itemgrp_pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "IT_GRP",
          caption: this.$t("it_grp"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "UOM",
          caption: this.$t("uom"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "UNIT_PRICE",
          caption: this.$t("unit_price"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
          width: 120,
          hidden: false,
        },
      ];
    },
  },
};
</script>

<style>
</style>
