<template>
  <v-container fluid v-resize="onResize">
    <v-row class="pt-1" dense>
      <v-col>
        <v-row dense class="d-flex justify-between align-center">
          <v-col cols="2" class="pl-5 pt-3">
            <BaseInput
              :label="$t('index')"
              v-model="indexModel"
              @keyPressEnter="_handleSearchTags"
            />
          </v-col>
          <v-col cols="2" class="pl-5 pt-3">
            <BaseSelect
              :label="$t('section')"
              v-model="sectionModel"
              :lstData="sectionList"
              :text_all="$t('all')"
              item-text="CODE"
              item-value="CODE"
            />
          </v-col>
          <v-col cols="2" class="pl-5 pt-3">
            <BaseSelect
              :label="$t('sign_type')"
              v-model="signTypeModel"
              :lstData="signTypeList"
              :text_all="$t('all')"
              item-text="CODE"
              item-value="CODE"
            />
          </v-col>
          <v-col md="1">
            <BaseButton
              btn_type="icon"
              icon_type="search"
              :disabled="isProcessing"
              @onclick="_handleSearchTags"
            />
          </v-col>
        </v-row>
        <v-col md="12" class="d-flex justify-end">
          <BaseButton
            btn_type="icon"
            icon_type="delete"
            @onclick="_handleDeleteRowTags"
            :disabled="isProcessing"
          />
          <BaseButton
            btn_type="icon"
            icon_type="save"
            @onclick="_handleSaveRowTags"
            :disabled="isProcessing"
          />
        </v-col>
        <v-row class="pt-1" cols="12" dense>
          <BaseGridView
            ref="refGridTags"
            :header="headerTags"
            :multiselect="true"
            :headertype="1"
            :height="gridTagsHeight"
            sel_procedure= "mes_sel_110kv_tags"
            :filter_paras="[indexModel,sectionModel,signTypeModel]"
            upd_procedure="mes_upd_110kv_tags" 
            :update_paras="['id', 'active_yn']"
          />
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>


<script>
export default {
  layout: "default",
  middleware: "user",

  components: {},
  data: () => ({
    indexModel: "",
    signTypeModel: "",
    sectionModel: "",
    sectionList: [],
    signTypeList: [],
    dataTags: [],
    activeList: [
      {
        CODE: "Y",
      },
      {
        CODE: "N",
      },
    ],
  }),
  async created() {},
  mounted() {
    this._handleFetchSctionTags();
    this._handleFetchSignTypeTags();
    // this._handleFetchTags();
  },
  watch: {},
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    gridTagsHeight() {
      return this.formContainerHeight - 100;
    },

    headerTags() {
      return [
        {
          field: "index",
          width: 100,
          title: this.$t("index"),
          alignment: "lef",
          type: "text",
          pinned: true,
        },
        {
          field: "signal_name",
          width: 300,
          title: this.$t("signal_name"),
          alignment: "lef",
          type: "text",
          pinned: true,
        },
        {
          field: "station_name",
          width: 200,
          title: this.$t("station_name"),
          alignment: "lef",
          type: "text",
          pinned: true,
        },
        {
          field: "signal_type",
          width: 100,
          title: this.$t("signal_type"),
          alignment: "lef",
          type: "text",
          pinned: true,
        },
        {
          field: "volt",
          width: 100,
          title: this.$t("volt"),
          alignment: "left",
          type: "text",
          pinned: true,
        },
        {
          field: "section",
          width: 100,
          title: this.$t("section"),
          alignment: "left",
          type: "text",
          pinned: true,
        },

        {
          field: "modbus_function",
          width: 200,
          title: this.$t("modbus_function"),
          alignment: "right",
          type: "text",
          pinned: true,
        },
        {
          field: "active_yn",
          width: 100,
          title: this.$t("active"),
          alignment: "left",
          type: "text",
          pinned: true,
          lookup: {
            dataSource: this.activeList,
            displayExpr: "CODE",
            valueExpr: "CODE",
          },
          allowEditing: true,
        },
      ];
    },
  },
  methods: {
    // async _handleFetchTags() {
    //   const dso2 = {
    //     selpro: "mes_sel_110kv_tags",
    //     type: "list",
    //     para: ["", "", ""],
    //   };
    //   this.dataTags = await this._dsoCall(dso2, "select", false);
    // },

    async _handleFetchSctionTags() {
      this.sectionList = await this._dsoCall(
        { selpro: "mes_sel_110kv_tag_filter", type: "list", para: ["section"] },
        "select",
        false
      );
    },
    async _handleFetchSignTypeTags() {
      this.signTypeList = await this._dsoCall(
        {
          selpro: "mes_sel_110kv_tag_filter",
          type: "list",
          para: ["sign_type"],
        },
        "select",
        false
      );
    },

    _handleSearchTags() {
      this.$refs.refGridTags.loadData();
    },

    // _handleFilterTags() {
    //   if (!this.dataTags.length) {
    //     return;
    //   }
    //   if (
    //     this.indexModel == "" &&
    //     this.signTypeModel == "All" &&
    //     this.sectionModel == "All"
    //   ) {
    //     this.$refs.refGridTags.setDataSource(this.dataTags);
    //     return;
    //   }

    //   this.$refs.refGridTags.setDataSource(
    //     this.dataTags.filter((item) => {
    //       return (
    //         item.index == this.indexModel ||
    //         item.signal_type == this.signTypeModel ||
    //         item.section == this.sectionModel
    //       );
    //     })
    //   );
    // },

    _handleDeleteRowTags() {
      this.$refs.refGridTags.onSetMarkedDelete();
    },

    _handleSaveRowTags() {
      // console.log("_handleSaveRowTags ");
      this.$refs.refGridTags.saveData();
      // this._handleFetchTags();
    },
  },
};
</script>
