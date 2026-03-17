<template>
  <GwGridLayout
    dense
    flat
    containerClass="py-0"
    @callBackHeight="parentLayoutHeight = $event"
  >
    <GwGridLayout
      child
      dense
      flat
      align="start"
      colsPerRow="1"
      containerClass="py-0 px-1"
      percentHeight="100"
      @callBackHeight="childrenLayoutHeight = $event"
    >
       <GwFlexBox colspan="2" > 
        <BaseDatePicker
        style="width:80%"
        v-model="dateSate"
        :label="$t('date')"
        pretoday="0"
      />
      <v-menu
       
        class="pt-0"
        v-model="menu"
        :close-on-content-click="false"
        offset-x
      >
        <template v-slot:activator="{ on, attrs }">
          <v-text-field
          style="width:20%"
            class="pt-0 mt-0 mb-1"
            :value="hour"
            readonly
            v-bind="attrs"
            v-on="on"
          ></v-text-field>
        </template>

        <v-time-picker
          ref="picker"
          @click:hour="selectingHourIfUseHoursOnly"
          class="custom-time-picker"
          v-model="hour"
          format="24hr"
        >
        </v-time-picker>
      </v-menu>
       </GwFlexBox>
      
      <BaseInput
        colspan="1"
        :label="$t('index')"
        v-model="inputIndex"
        @keyPressEnter="onSearchHistory"
      />
      <BaseButton
        colspan="2"
        btn_type="icon"
        icon_type="search"
        :disabled="isProcessing"
        @onclick="onSearchHistory"
      />
      <BaseGridView
        colspan="12"
        ref="refGridHistory"
        :header="grdHeaderHistory"
        :multiselect="true"
        :headertype="1"
        :height="gridHeight"
      />
      <GwFlexBox colspan="3" justify="center"> </GwFlexBox>
      <GwFlexBox colspan="6" justify="center">
        <v-pagination
          v-model="page"
          class="my-4"
          :length="page_length"
        ></v-pagination>
      </GwFlexBox>
      <GwFlexBox colspan="3" justify="center"> </GwFlexBox>
    </GwGridLayout>
  </GwGridLayout>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {},
  data: () => ({
    parentLayoutHeight: 0,
    childrenLayoutHeight: 0,
    menu: false,
    hour: "00:00",
    dateSate: "",
    dataHistory: [],
    dataTags: [],
    page: 1,
    page_length: 1,
    inputIndex: "",
    picktime: false,
  }),
  async created() {},
  mounted() {},
  watch: {
    page: async function () {
      this.onSearchHistory();
    },
    hour: async function () {
      this.page = 1;
    },
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    gridHeight() {
      return this.formContainerHeight - 200;
    },

    grdHeaderHistory() {
      return [
        {
          field: "index",
          width: "12%",
          title: this.$t("index"),
          alignment: "lef",
          type: "text",
          pinned: true,
        },
        {
          field: "yyyymmddhh24miss",
          width: "14%",
          title: this.$t("time"),
          alignment: "lef",
          type: "text",
          pinned: true,
        },
        {
          field: "keyType",
          width: "12%",
          title: this.$t("type"),
          alignment: "lef",
          type: "text",
          pinned: true,
          //   datasource: { KEY: 'index', VALUE:'signal_type', data: this.dataTags},
          lookup: {
            dataSource: this.dataTags,
            displayExpr: "signal_type",
            valueExpr: "index",
          },
        },
        {
          field: "keyObject",
          width: "12%",
          title: this.$t("object"),
          alignment: "lef",
          type: "text",
          pinned: true,
          lookup: {
            dataSource: this.dataTags,
            displayExpr: "signal_name",
            valueExpr: "index",
          },
        },
        {
          field: "value",
          width: "12%",
          title: this.$t("value"),
          alignment: "right",
          type: "text",
          pinned: true,
        },
        {
          field: "qualifier",
          width: "12%",
          title: this.$t("qualifier"),
          alignment: "lef",
          type: "text",
          pinned: true,
        },
        {
          field: "class",
          width: "12%",
          title: this.$t("class"),
          alignment: "lef",
          type: "text",
          pinned: true,
        },
        {
          field: "class_class",
          width: "12%",
          title: this.$t("class_class"),
          alignment: "lef",
          type: "text",
          pinned: true,
        },
      ];
    },
  },
  methods: {
    selectingHourIfUseHoursOnly() {
      this.$nextTick(() => {
        this.$refs.picker.selectingHour = true;
      });
    },
    async onSearchHistory() {
      if (!this.dataTags.length) {
        const dso2 = {
          selpro: "mes_sel_110kv_tags",
          type: "list",
          para: ["", "All", "All"],
        };
        this.dataTags = await this._dsoCall(dso2, "select", false);
      }

      if (!this.inputIndex) {
        this._handleSearchOnlyDate();
      } else {
        this._handleSearchWithIndex();
      }
    },

    async _handleSearchWithIndex() {
      let chosenHour = this.hour;
      if (chosenHour == "00:00") {
        chosenHour = "";
      } else {
        chosenHour = chosenHour.substr(0, 2);
      }
      const dso = {
        selpro: "mes_sel_110kv_data_search_nocache",
        type: "list",
        para: [this.dateSate, this.inputIndex, chosenHour],
      };
      this.dataHistory = [];
      this.dataHistory = await this._dsoCall(dso, "select", false);
      this.$refs.refGridHistory.setDataSource(this.dataHistory);
      this.page_length = 1;
    },

    async _handleSearchOnlyDate() {
      let chosenHour = this.hour;
      if (chosenHour == "00:00") {
        chosenHour = "";
      } else {
        chosenHour = chosenHour.substr(0, 2);
      }
      const dso = {
        selpro: "mes_sel_110kv_data_nocache",
        type: "list",
        para: [this.dateSate, this.page - 1, 4, chosenHour],
      };
      const data = await this._dsoCall(dso, "select", false);
      this.dataHistory = [];
      try {
        this.page_length = data[0] ? data[0].total_page : 1;

        for (var i = 0; i < data.length; i++) {
          for (const ind in JSON.parse(data[i].value)) {
            this.dataHistory = [
              ...this.dataHistory,
              {
                yyyymmddhh24miss: data[i].yyyymmddhh24miss,
                index: ind,
                keyType: ind,
                keyObject: ind,
                value: JSON.parse(data[i].value)[ind],
              },
            ];
          }
        }
      } catch (error) {
        console.log(error);
      }

      this.$refs.refGridHistory.setDataSource(this.dataHistory);
    },
  },
};
</script>
<style>
.custom-time-picker .v-time-picker-title {
  pointer-events: none;
}
</style>































