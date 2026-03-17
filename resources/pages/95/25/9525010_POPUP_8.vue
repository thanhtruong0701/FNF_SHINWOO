<template>
  <v-dialog id="bank-dialog" max-width="1200" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("get_parts") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pa-2" v-resize="onResize">
        <v-row dense>
          <v-col md="2">
            <BaseSelect
              :label="$t('cur_cost_center')"
              v-model="itemParts"
              :lstData="lstParts"
              item-text="GRP"
              item-value="PK"
              :text_all="$t('all')"
            />
          </v-col>
          <v-col md="3">
            <BaseInput :label="$t('part')" v-model="txtParts" />
          </v-col>
          <v-col md="2">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="search"
                :btn_text="$t('search')"
                @onclick="onClick('search')"
              />
              <BaseButton
                icon_type="select"
                :btn_text="$t('select')"
                @onclick="onClick('select')"
              />
            </div>
          </v-col>
        </v-row>
        <v-row dense>
          <BaseGridView
            column-resizing-mode="widget"
            ref="grdParts"
            :setting="true"
            :multiselect="true"
            :selectionmode="'multiplerows'"
            :height="limitHeightGrdParts"
            :header="headerGrdParts"
            sel_procedure="LG_SEL_9525010_POPUP_7_PARTS"
            :filter_paras="[this.itemParts, this.txtParts]"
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
    lstParts: [],
    itemParts: "",
    txtParts: "",
    headerGrdParts: [],
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {},

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrdParts() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.45;
      } else {
        return this.windowHeight * 0.83;
      }
    },
  },

  methods: {
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdParts.loadData();
          break;
        case "select":
          const _data = this.$refs.grdParts.getSelectedRows();
          this.$emit("callBackData", _data);
          this.dialogIsShow = false;
          break;
      }
    },
    async getDataList() {
      const resParts = await this._getDataList(
        "LG_SEL_9525010_ALL_SELBOX_NOCACHE",
        ["16"]
      );
      if (resParts.length > 0) {
        this.lstParts = resParts;
      }
    },
    initHeader() {
      this.headerGrdParts = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "UOM",
          caption: this.$t("uom"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "PUR_PRICE",
          caption: this.$t("pur_price"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
          width: 120,
          allowEditing: false,
          hidden: false,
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
